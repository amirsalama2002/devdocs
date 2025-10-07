import React, { useState } from "react";
import { Copy, Menu ,Check } from "lucide-react";


const lessons = [
  {
    id: 1,
  level: "Junior",
  title: "Introduction to Laravel",
  content: `
Laravel is a modern PHP framework designed for elegant and scalable web development.  
It follows the MVC pattern (Model-View-Controller) and provides tools for routing, database handling, and authentication.

✨ Why Laravel?
- Clean and expressive syntax
- Built-in Authentication
- Eloquent ORM for easy database operations
- Blade templating engine for dynamic views
- Artisan CLI for productivity
- Strong community support

📌 Tips:
- Always read official docs: https://laravel.com/docs
- Use Homestead or Laravel Sail for local development
- Follow PSR standards for clean code
`,
  code: `# Create a new Laravel project
composer create-project laravel/laravel myapp

# Navigate to project
cd myapp

# Start development server
php artisan serve
`,
  example: `
# Example route in routes/web.php
Route::get('/', function () {
    return view('welcome');
});

# Example controller
php artisan make:controller HomeController
`,
  resources: [
    { name: "Official Docs", link: "https://laravel.com/docs" },
    { name: "Laracasts Tutorials", link: "https://laracasts.com" }
  ]
  },
  {
    id: 2,
    level: "Junior",
    title: "Installation & Requirements",
    content: `
To install Laravel, ensure you have:
- PHP >= 8.1
- Composer
- MySQL or SQLite

Then run:
composer create-project laravel/laravel blog

Run the development server:
php artisan serve
`,
    code: `composer create-project laravel/laravel blog\nphp artisan serve`,
  },
  {
    id: 3,
    level: "Junior",
    title: "Project Folder Structure",
    content: `
Laravel organizes files in a structured way:

📁 app/ - Application logic (Models, Controllers)
📁 routes/ - Routes (web.php, api.php)
📁 resources/ - Blade views, CSS, JS
📁 database/ - Migrations and Seeders
📁 config/ - Configuration files
📁 public/ - Entry point and assets
📁 tests/ - Automated tests
`,
    code: `php artisan serve`,
  },
  {
    id: 4,
    level: "Junior",
    title: "Routing Basics",
    content: `
Routes define how Laravel responds to a URL request.  
Routes are stored in routes/web.php (for web) and routes/api.php (for APIs).

Example:
`,
    code: `Route::get('/', function () {
    return view('welcome');
});

Route::get('/about', function () {
    return 'About Page';
});`,
  },
  {
    id: 5,
    level: "Junior",
    title: "Controllers in Laravel",
    content: `
Controllers group route logic together.  
You can create one using Artisan CLI.

Example:
php artisan make:controller UserController

Then define methods in the controller and map them in routes.
`,
    code: `class UserController extends Controller {
    public function index() {
        return "All Users";
    }
}

Route::get('/users', [UserController::class, 'index']);`,
  },
  {
    id: 6,
    level: "Junior",
    title: "Views & Blade Templates",
    content: `
Blade is Laravel's templating engine.  
Views are stored in resources/views.

Example view: resources/views/home.blade.php
`,
    code: `<h1>Welcome to Laravel!</h1>

<p>This is a Blade view example.</p>`,
  },
  {
    id: 7,
    level: "Junior",
    title: "Models and Eloquent ORM",
    content: `
Models represent database tables using Eloquent ORM.

Create a model:
php artisan make:model Product -m

This creates a model and a migration file.
`,
    code: `class Product extends Model {
    protected $fillable = ['name', 'price'];
}`,
  },
  {
    id: 8,
    level: "Junior",
    title: "Database Migrations",
    content: `
Migrations act like version control for your database.

Create a migration:
php artisan make:migration create_products_table

Run migrations:
php artisan migrate
`,
    code: `Schema::create('products', function (Blueprint $table) {
    $table->id();
    $table->string('name');
    $table->decimal('price', 8, 2);
    $table->timestamps();
});`,
  },
  {
    id: 9,
    level: "Junior",
    title: "Database Seeding",
    content: `
Seeders let you populate your database with test data.

Example:
php artisan make:seeder ProductSeeder

Then register it in DatabaseSeeder and run:
php artisan db:seed
`,
    code: `Product::create([
    'name' => 'Laptop',
    'price' => 1200,
]);`,
  },
  {
    id: 10,
    level: "Junior",
    title: "Request & Response Basics",
    content: `
Laravel handles requests via the Request class and responses via Response objects.

Example:
`,
    code: `use Illuminate\\Http\\Request;

Route::post('/data', function (Request $request) {
    return response()->json([
        'name' => $request->input('name'),
    ]);
});`,
  },
  {
    id: 11,
    level: "Junior",
    title: "Validation Basics",
    content: `
Laravel provides powerful validation rules directly in controllers or form requests.

Example:
`,
    code: `$request->validate([
    'name' => 'required|string|max:255',
    'email' => 'required|email|unique:users,email',
]);`,
  },
  {
    id: 12,
    level: "Junior",
    title: "Artisan CLI Essentials",
    content: `
Artisan is Laravel’s command-line tool for productivity.

Examples:
- php artisan make:model Product -m
- php artisan make:controller UserController
- php artisan route:list
- php artisan migrate
`,
    code: `php artisan route:list`,
  },
  {
    id: 13,
    level: "Mid",
    title: "Authentication & Authorization",
    content: `
Laravel provides built-in authentication scaffolding and authorization mechanisms.

Example:
- Protect routes using auth middleware
- Use Gates or Policies to manage access control
`,
    code: `Route::middleware('auth')->group(function () {
    Route::get('/dashboard', [DashboardController::class, 'index']);
});

Gate::define('update-post', function ($user, $post) {
    return $user->id === $post->user_id;
});`,
  },
  {
    id: 14,
    level: "Mid",
    title: "Middleware",
    content: `
Middleware allows you to filter HTTP requests entering your application.

Example:
- Create custom middleware
- Register middleware in Kernel.php
`,
    code: `php artisan make:middleware CheckAge

public function handle($request, Closure $next) {
    if ($request->age < 18) {
        return redirect('home');
    }
    return $next($request);
}

protected $routeMiddleware = [
    'age' => \\App\\Http\\Middleware\\CheckAge::class,
];`,
  },
  {
    id: 15,
    level: "Mid",
    title: "Eloquent Relationships",
    content: `
Eloquent ORM provides easy-to-use relationship methods between models.

Examples:
- One to Many
- Many to Many
`,
    code: `// One to Many
class User extends Model {
    public function posts() {
        return $this->hasMany(Post::class);
    }
}

// Many to Many
class User extends Model {
    public function roles() {
        return $this->belongsToMany(Role::class);
    }
}`,
  },
  {
    id: 16,
    level: "Mid",
    title: "File Upload & Storage",
    content: `
Laravel allows file uploads easily and stores them in configured disks.

Examples:
- Upload files via controller
- Access files using Storage facade
`,
    code: `$request->file('avatar')->store('avatars');

Storage::url('avatars/filename.jpg');`,
  },
  {
    id: 17,
    level: "Mid",
    title: "API Routes & Resources",
    content: `
Laravel makes building APIs easy using apiResource and Resource classes.

Examples:
- Define API routes
- Return structured JSON via Resources
`,
    code: `Route::apiResource('posts', PostController::class);

public function index() {
    return PostResource::collection(Post::all());
}

class PostResource extends JsonResource {
    public function toArray($request) {
        return [
            'id' => $this->id,
            'title' => $this->title,
            'body' => $this->body,
            'created_at' => $this->created_at,
        ];
    }
}`,
  },

];

const LaravelDocs = () => {
  const [selectedLesson, setSelectedLesson] = useState(lessons[0]);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [copied, setCopied] = useState(false);

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
       setCopied(true);
  setTimeout(() => setCopied(false), 2000);
    
  };

  

  // فلترة الدروس حسب البحث
  const filteredLessons = lessons.filter(
    (lesson) =>
      lesson.title.toLowerCase().includes(search.toLowerCase()) ||
      lesson.level.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-slate-900 via-gray-900 to-gray-800 text-gray-100">
      {/* Mobile Toggle Button */}
      <button
        className="md:hidden fixed top-4 left-4 z-50 p-2 bg-blue-600 rounded-md shadow-lg"
        onClick={() => setSidebarOpen(!sidebarOpen)}
      >
        <Menu size={24} />
      </button>

      {/* Sidebar */}
     {/* 🔹 Mobile Sidebar Toggle Icon (يظهر فقط في الشاشات الصغيرة) */}
<button
  onClick={() => setSidebarOpen(!sidebarOpen)}
  className="md:hidden fixed bottom-6 left-6 z-50 p-4 rounded-full bg-blue-600 hover:bg-blue-700 shadow-lg transition-all duration-300 active:scale-95"
>
  {sidebarOpen ? (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="w-6 h-6 text-white"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
  ) : (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="w-6 h-6 text-white"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
    </svg>
  )}
</button>

{/* 🔹 Sidebar ثابت */}
{/* 🔹 Mobile Sidebar Toggle Icon (يظهر فقط في الشاشات الصغيرة) */}
<button
  onClick={() => setSidebarOpen(!sidebarOpen)}
  className="md:hidden fixed bottom-6 left-6 z-50 p-4 rounded-full bg-blue-600 hover:bg-blue-700 shadow-lg transition-all duration-300 active:scale-95"
>
  {sidebarOpen ? (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="w-6 h-6 text-white"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
  ) : (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="w-6 h-6 text-white"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
    </svg>
  )}
</button>

{/* 🔹 Sidebar ثابت مع Scroll داخلي */}
<aside
  className={`fixed top-16 left-0 h-[calc(100vh-4rem)] w-72 p-5 
  bg-slate-800/90 border-r border-gray-700 backdrop-blur-md shadow-xl 
  transition-transform duration-300 z-40 
  ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} 
  md:translate-x-0 md:flex flex-col overflow-y-auto scrollbar-thin scrollbar-thumb-gray-600 scrollbar-track-gray-800`}
>
  <h2 className="text-2xl font-bold text-blue-400 mb-5 tracking-wide">
    Laravel Docs
  </h2>

  <input
    type="text"
    placeholder="Search lessons..."
    value={search}
    onChange={(e) => setSearch(e.target.value)}
    className="w-full mb-5 px-3 py-2 text-sm bg-gray-900 border border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
  />

  <ul className="space-y-3 flex-1">
    {filteredLessons.length > 0 ? (
      filteredLessons.map((lesson) => (
        <li
          key={lesson.id}
          onClick={() => {
            setSelectedLesson(lesson);
            setSidebarOpen(false);
          }}
          className={`cursor-pointer px-3 py-2 rounded-lg text-sm font-medium transition-all ${
            selectedLesson.id === lesson.id
              ? "bg-blue-600 text-white shadow-md"
              : "hover:bg-gray-700 text-gray-300"
          }`}
        >
          {lesson.level} → {lesson.title}
        </li>
      ))
    ) : (
      <li className="text-gray-400 text-sm italic">No lessons found.</li>
    )}
  </ul>
</aside>



      {/* Main Content */}
        <main className="flex-1 p-8 overflow-y-auto ml-0 md:ml-72">
      <div className="max-w-3xl w-full mx-auto">
        <div className="bg-slate-800/60 border border-gray-700 backdrop-blur-lg shadow-lg rounded-2xl p-8 transition-all hover:shadow-blue-800/40">
          <h1 className="text-3xl font-extrabold text-blue-400 mb-4">
            {selectedLesson.title}
          </h1>
          <p className="text-gray-300 whitespace-pre-wrap mb-6 leading-relaxed">
            {selectedLesson.content}
          </p>

          {selectedLesson.code && (
            <div className="relative bg-gray-900 text-gray-100 rounded-xl overflow-hidden border border-gray-700">
              <button
                onClick={() => copyToClipboard(selectedLesson.code)}
                className={`absolute top-0 right-2 text-xs px-3 py-1 rounded flex items-center gap-1 transition-all ${
                  copied
                    ? "bg-green-600 text-white"
                    : "bg-blue-600 hover:bg-blue-500"
                }`}
              >
                {copied ? <Check size={14} /> : <Copy size={14} />}
                {copied ? "Copied!" : "Copy"}
              </button>

              <pre className="p-4 overflow-x-auto text-sm font-mono">
                {selectedLesson.code}
              </pre>
            </div>
          )}
        </div>
      </div>
    </main>
    </div>
  );
};

export default LaravelDocs;
