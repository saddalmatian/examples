/**
 * ts_patterns.ts — TypeScript Idioms and Best Practices
 *
 * Demonstrates: interfaces vs type aliases, generics, utility types,
 * type guards, discriminated unions, mapped types, and conditional types.
 */

// =============================================================================
// Interfaces and Type Aliases
// =============================================================================

// Interface — great for object shapes; supports declaration merging
interface User {
  readonly id: number;
  name:  string;
  email: string;
  age?:  number;         // optional property
}

// Extending an interface
interface AdminUser extends User {
  permissions: string[];
}

// Type alias — useful for unions, intersections, and complex types
type ID = string | number;
type Point = { x: number; y: number };
type Named = { name: string };
type NamedPoint = Point & Named;   // intersection type


// =============================================================================
// Generics — write once, work with any type
// =============================================================================

// Generic stack data structure
class Stack<T> {
  private items: T[] = [];

  push(item: T): void    { this.items.push(item); }
  pop():  T | undefined  { return this.items.pop(); }
  peek(): T | undefined  { return this.items[this.items.length - 1]; }
  get size(): number     { return this.items.length; }
  isEmpty(): boolean     { return this.items.length === 0; }
}

// Generic function with constraint — T must have a `length` property
function longest<T extends { length: number }>(a: T, b: T): T {
  return a.length >= b.length ? a : b;
}

// Generic with default type parameter
interface ApiResponse<T = unknown> {
  data:    T;
  status:  number;
  message: string;
}

console.log("=== Generics ===");
const numStack = new Stack<number>();
numStack.push(1); numStack.push(2); numStack.push(3);
console.log("Stack peek:", numStack.peek());    // 3
console.log("Stack size:", numStack.size);      // 3
console.log("Popped    :", numStack.pop());      // 3

console.log("longest('hi', 'hello'):", longest("hi", "hello")); // "hello"
console.log("longest([1],[1,2,3])   :", longest([1], [1, 2, 3])); // [1,2,3]


// =============================================================================
// Utility Types — built-in generic transformations
// =============================================================================
console.log("\n=== Utility Types ===");

interface BlogPost {
  id:        number;
  title:     string;
  body:      string;
  author:    string;
  published: boolean;
}

type DraftPost      = Partial<BlogPost>;               // all fields optional
type RequiredPost   = Required<DraftPost>;             // all fields required
type PostPreview    = Pick<BlogPost, "id" | "title">;  // subset of fields
type PostWithoutId  = Omit<BlogPost, "id">;            // exclude a field
type ReadonlyPost   = Readonly<BlogPost>;              // all fields readonly
type PostRecord     = Record<string, BlogPost>;        // string-keyed map

// Practical example: update function only takes changed fields
function updatePost(post: BlogPost, changes: Partial<BlogPost>): BlogPost {
  return { ...post, ...changes };
}

const post: BlogPost = { id: 1, title: "Hello", body: "...", author: "Alice", published: false };
const updated = updatePost(post, { title: "Hello World", published: true });
console.log("Updated post title:", updated.title);
console.log("Published         :", updated.published);


// =============================================================================
// Type Guards — narrow types at runtime
// =============================================================================
console.log("\n=== Type Guards ===");

// typeof guard
function processInput(input: string | number): string {
  if (typeof input === "string") {
    return input.toUpperCase();   // TypeScript knows it's string here
  }
  return input.toFixed(2);        // TypeScript knows it's number here
}

// instanceof guard
class Dog  { bark()  { return "Woof!"; } }
class Cat  { meow()  { return "Meow!"; } }
type Pet = Dog | Cat;

function makeSound(pet: Pet): string {
  if (pet instanceof Dog) return pet.bark();
  return pet.meow();
}

// Custom type guard (predicate)
function isUser(obj: unknown): obj is User {
  return (
    typeof obj === "object" && obj !== null &&
    "id"    in obj && typeof (obj as User).id    === "number" &&
    "name"  in obj && typeof (obj as User).name  === "string" &&
    "email" in obj && typeof (obj as User).email === "string"
  );
}

console.log("processInput('hello'):", processInput("hello"));
console.log("processInput(3.14)   :", processInput(3.14));
console.log("makeSound(Dog)       :", makeSound(new Dog()));
console.log("isUser({...})        :", isUser({ id: 1, name: "Alice", email: "a@b.com" }));
console.log("isUser('nope')       :", isUser("nope"));


// =============================================================================
// Discriminated Unions — exhaustive pattern matching
// =============================================================================
console.log("\n=== Discriminated Unions ===");

type Shape =
  | { kind: "circle";    radius: number }
  | { kind: "rectangle"; width: number; height: number }
  | { kind: "triangle";  base: number;  height: number };

function area(shape: Shape): number {
  switch (shape.kind) {
    case "circle":    return Math.PI * shape.radius ** 2;
    case "rectangle": return shape.width * shape.height;
    case "triangle":  return 0.5 * shape.base * shape.height;
    // TypeScript will error if a new case is added to Shape but not handled here
    default: {
      const _exhaustive: never = shape;
      throw new Error(`Unknown shape: ${JSON.stringify(_exhaustive)}`);
    }
  }
}

console.log("Circle area   :", area({ kind: "circle",    radius: 5 }).toFixed(2));
console.log("Rectangle area:", area({ kind: "rectangle", width: 4, height: 6 }));
console.log("Triangle area :", area({ kind: "triangle",  base: 3, height: 8 }));


// =============================================================================
// Conditional and Mapped Types
// =============================================================================

// Conditional type — infer the element type of an array
type ElementType<T> = T extends (infer U)[] ? U : never;
type NumEl  = ElementType<number[]>;   // number
type StrEl  = ElementType<string[]>;   // string

// Mapped type — make all string properties uppercase-valued
type Stringify<T> = { [K in keyof T]: string };

// Template literal types (TS 4.1+)
type EventName<T extends string> = `on${Capitalize<T>}`;
type ClickEvent = EventName<"click">;    // "onClick"
type FocusEvent = EventName<"focus">;    // "onFocus"

console.log("\n=== Template Literal Types (compile-time only) ===");
const handler: EventName<"change"> = "onChange";
console.log("Event handler name:", handler);
