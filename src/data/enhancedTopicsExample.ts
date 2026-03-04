// This file shows examples of enhanced topics with all new features
// Use this as a template to enhance the remaining topics!

export const enhancedTopicsExample = {
  '1': {
    title: 'Introduction to Django',
    subtitle: 'Meet your new best friend for building websites!',
    emoji: '🎯',
    realWorldExample: 'Think of Django like LEGO blocks for websites! Just like you use LEGO to build amazing castles and spaceships, Django helps programmers build cool websites like Instagram, YouTube, and Pinterest! 🏰🚀',
    quickTip: 'Django is written in Python - a language that reads almost like English! If you can read, you can learn Django! 🐍',
    
    // NEW: Key Concepts
    keyConcepts: [
      {
        icon: 'star' as const,
        title: 'Web Framework',
        description: 'Django is a complete toolkit for building websites - it handles everything from databases to user logins!',
        example: 'Like having a complete LEGO set instead of loose bricks'
      },
      {
        icon: 'zap' as const,
        title: 'Batteries Included',
        description: 'Django comes with tons of built-in features so you don\'t have to build everything from scratch.',
        example: 'Admin panel, user authentication, and security all FREE!'
      },
      {
        icon: 'target' as const,
        title: 'MVT Pattern',
        description: 'Django organizes code into Models (data), Views (logic), and Templates (display).',
        example: 'Like organizing your room into zones: toys, desk, and bed'
      },
      {
        icon: 'rocket' as const,
        title: 'Rapid Development',
        description: 'Build complete websites in days or weeks instead of months!',
        example: 'Instagram was built with Django and serves millions of users!'
      }
    ],
    
    // NEW: Visual Flow
    visualFlow: {
      title: 'How Django Works',
      description: 'Let\'s see how Django handles a website request from start to finish!',
      direction: 'horizontal' as const,
      steps: [
        {
          icon: '🌐',
          title: 'User Request',
          description: 'A visitor types a URL in their browser and hits enter'
        },
        {
          icon: '🗺️',
          title: 'URL Router',
          description: 'Django checks its map (urls.py) to find which view to call'
        },
        {
          icon: '🧠',
          title: 'View Function',
          description: 'The view processes the request and gets data from the database'
        },
        {
          icon: '💾',
          title: 'Model/Database',
          description: 'Models fetch the needed data from the database'
        },
        {
          icon: '🎨',
          title: 'Template',
          description: 'Template creates beautiful HTML with the data'
        },
        {
          icon: '✅',
          title: 'Response',
          description: 'Django sends the finished page back to the user!'
        }
      ]
    },
    
    // NEW: Demonstrations
    demonstrations: [
      {
        title: 'Django in Action',
        description: 'Let\'s see a super simple Django example. When someone visits your homepage, Django shows them a welcome message!',
        visualDescription: '1️⃣ User visits yoursite.com → 2️⃣ Django checks URL routes → 3️⃣ Calls home view → 4️⃣ Returns "Welcome!" page',
        inputExample: 'User Request:\nGET http://yoursite.com/',
        outputExample: 'Django Response:\nHTTP 200 OK\n<html>\n  <h1>Welcome to my site!</h1>\n</html>',
        codeExample: `# urls.py - The map
urlpatterns = [
    path('', views.home),  # Empty path = homepage
]

# views.py - The brain
def home(request):
    return HttpResponse('<h1>Welcome to my site!</h1>')

# That's it! Django handles the rest! 🎉`
      },
      {
        title: 'MVT Pattern Example',
        description: 'See how Model, View, and Template work together to show a list of blog posts!',
        visualDescription: '1️⃣ View asks Model for posts → 2️⃣ Model queries database → 3️⃣ View passes posts to Template → 4️⃣ Template renders HTML → 5️⃣ User sees beautiful blog page!',
        inputExample: 'URL: /blog/',
        outputExample: '📝 My First Post\n📝 Learning Django\n📝 Python is Fun!',
        codeExample: `# models.py - The Data
class Post(models.Model):
    title = models.CharField(max_length=200)
    content = models.TextField()

# views.py - The Logic
def blog_list(request):
    posts = Post.objects.all()  # Get all posts
    return render(request, 'blog.html', {'posts': posts})

# blog.html - The Display
{% for post in posts %}
    <h2>{{ post.title }}</h2>
    <p>{{ post.content }}</p>
{% endfor %}`
      }
    ],
    
    // Existing sections (keeping original content)
    sections: [
      {
        heading: '🤔 What is Django?',
        content: 'Django is a free and super powerful tool that helps people build websites really fast! It\'s like a magical toolbox full of ready-made pieces that work together perfectly.',
        points: [
          'Created by awesome developers who wanted to make web development easier',
          'Used by big companies like Instagram, Spotify, and NASA!',
          'It\'s completely FREE and anyone can use it',
          'Has a huge community of friendly developers ready to help'
        ]
      },
      {
        heading: '🌟 Why Django is Awesome!',
        content: 'Imagine you want to build a treehouse. You could cut down trees, make planks, and build everything from scratch... OR you could use a kit with pre-made walls, floors, and a roof! Django is like that kit but for websites!',
        points: [
          '⚡ Super Fast: Build websites in days, not months!',
          '🔒 Extra Safe: Django protects your website from bad guys automatically',
          '📦 Batteries Included: Comes with everything you need built-in',
          '🌍 Works Everywhere: From small blogs to giant social networks',
          '🎓 Easy to Learn: Perfect for beginners and loved by experts'
        ]
      },
      {
        heading: '🎁 Django Features (Cool Stuff Inside!)',
        content: 'Django comes with so many helpful features, it\'s like getting a Swiss Army knife for coding!',
        points: [
          '🎨 Admin Panel: A ready-made control center for your website',
          '🔐 User Accounts: Login, logout, and password features built-in',
          '💾 Database Magic: Store information without learning complicated database stuff',
          '🛡️ Security Shield: Keeps hackers away automatically',
          '📱 URL Routing: Helps people navigate your website smoothly',
          '🖼️ Template System: Make beautiful pages easily'
        ]
      },
      {
        heading: '🏗️ MVT Architecture (How Django Thinks)',
        content: 'Django organizes websites using a pattern called MVT. Think of it like organizing your bedroom into three zones:',
        points: [
          '📊 M = Models (The Toy Box): Where you keep all your data stored neatly',
          '👀 V = Views (The Play Area): Where the action happens - this is your brain!',
          '🎨 T = Templates (The Decorations): How everything looks on your walls'
        ],
        code: `# Think of MVT like making a sandwich!

# MODEL (Ingredients) 🥪
class Sandwich:
    bread = "Wheat"
    cheese = "Cheddar"
    veggies = ["Lettuce", "Tomato"]

# VIEW (Recipe/Instructions) 👨‍🍳
def make_sandwich(request):
    ingredients = Sandwich()
    return show_sandwich(ingredients)

# TEMPLATE (How it looks on the plate) 🍽️
# Shows the beautiful sandwich to eat!`,
        language: 'python',
        note: 'Every Django website uses this MVT pattern. Once you understand it, you can build ANYTHING!'
      }
    ],
    
    // NEW: Comparison
    comparison: {
      title: 'Django vs Other Popular Frameworks',
      items: [
        {
          label: 'Django (Python)',
          description: 'Full-featured web framework with everything built-in',
          pros: [
            'Complete admin panel included',
            'Strong security features',
            'Excellent documentation',
            'Large community',
            'Perfect for beginners'
          ],
          cons: [
            'Can be overwhelming for tiny projects',
            'Less flexible than micro-frameworks'
          ],
          bestFor: 'Complete websites, blogs, e-commerce, social networks'
        },
        {
          label: 'Flask (Python)',
          description: 'Lightweight micro-framework for Python',
          pros: [
            'Very simple to learn',
            'Extremely flexible',
            'Great for small projects',
            'Minimal code'
          ],
          cons: [
            'You build everything yourself',
            'No admin panel',
            'More setup required',
            'Less structure'
          ],
          bestFor: 'Small apps, APIs, learning web basics, microservices'
        },
        {
          label: 'Node.js/Express',
          description: 'JavaScript framework for building web apps',
          pros: [
            'Use JavaScript everywhere',
            'Very fast performance',
            'Great for real-time apps',
            'Huge npm ecosystem'
          ],
          cons: [
            'Callback complexity',
            'Less structured',
            'Need to choose everything',
            'Steeper learning curve'
          ],
          bestFor: 'Real-time apps, chat applications, APIs, JavaScript developers'
        }
      ]
    },
    
    // NEW: Interactive Quiz
    quiz: {
      title: 'Test Your Django Knowledge!',
      questions: [
        {
          question: 'What does MVT stand for in Django?',
          options: [
            {
              text: 'Model, View, Template',
              isCorrect: true,
              explanation: 'Correct! MVT stands for Model (data), View (logic), and Template (presentation). This is how Django organizes web applications!'
            },
            {
              text: 'Model, Video, Text',
              isCorrect: false,
              explanation: 'Not quite! MVT is about how Django organizes code, not media types. Try again!'
            },
            {
              text: 'Menu, View, Table',
              isCorrect: false,
              explanation: 'Nice try, but MVT stands for Model, View, Template - the three parts of Django architecture!'
            },
            {
              text: 'My Very Terrific-framework',
              isCorrect: false,
              explanation: 'Haha, creative! But MVT stands for Model, View, Template! 😄'
            }
          ],
          hint: 'Think about the three main parts of any web application: data storage, business logic, and presentation.'
        },
        {
          question: 'Which famous website uses Django?',
          options: [
            {
              text: 'Instagram',
              isCorrect: true,
              explanation: 'Yes! Instagram was built with Django and handles billions of photos and millions of users every day!'
            },
            {
              text: 'Facebook',
              isCorrect: false,
              explanation: 'Facebook uses PHP, but Instagram (owned by Facebook) uses Django!'
            },
            {
              text: 'Twitter',
              isCorrect: false,
              explanation: 'Twitter uses Scala and JavaScript. But many big sites DO use Django!'
            },
            {
              text: 'Google',
              isCorrect: false,
              explanation: 'Google uses many languages, but not primarily Django. Try again!'
            }
          ],
          hint: 'It\'s a photo-sharing social network that starts with "I" and ends with "gram"!'
        },
        {
          question: 'What does "Batteries Included" mean for Django?',
          options: [
            {
              text: 'It comes with many built-in features',
              isCorrect: true,
              explanation: 'Exactly! Django includes admin panel, authentication, ORM, security features, and tons more out of the box! No assembly required!'
            },
            {
              text: 'You need to buy batteries separately',
              isCorrect: false,
              explanation: 'No purchases needed! "Batteries Included" means all the features are already built-in and ready to use!'
            },
            {
              text: 'It runs on battery power',
              isCorrect: false,
              explanation: 'Haha! It means Django comes with lots of features already included - like a toy that has batteries in the box!'
            },
            {
              text: 'It needs electricity to work',
              isCorrect: false,
              explanation: 'Not about actual power! It means Django has everything you need built-in and ready to use!'
            }
          ],
          hint: 'Think about what you get when you buy a toy that says "batteries included" - you don\'t need to buy extra parts!'
        },
        {
          question: 'What language is Django written in?',
          options: [
            {
              text: 'Python',
              isCorrect: true,
              explanation: 'Perfect! Django is written in Python, a language that\'s easy to read and super powerful!'
            },
            {
              text: 'JavaScript',
              isCorrect: false,
              explanation: 'JavaScript is great, but Django uses Python! Think of the snake emoji 🐍'
            },
            {
              text: 'Java',
              isCorrect: false,
              explanation: 'Nope! Java and JavaScript are different, and Django uses neither - it uses Python!'
            },
            {
              text: 'Ruby',
              isCorrect: false,
              explanation: 'Ruby has its own framework called Rails. Django uses Python!'
            }
          ],
          hint: 'Think of a friendly snake! 🐍'
        }
      ]
    },
    
    challenge: 'Research and list 5 famous websites or apps that use Django. Can you find any that surprise you? Share your findings! 🔍'
  },
  
  '3': {
    title: 'Django Project & App Structure',
    subtitle: 'Understanding how Django organizes everything!',
    emoji: '📁',
    realWorldExample: 'Think of a Django project like a school 🏫. The school (project) has many classrooms (apps). Each classroom teaches something different - math, science, art. Similarly, a Django project has different apps for different features like users, blog posts, or shopping cart! 📚',
    quickTip: 'One project, many apps! Keep each app focused on one thing - just like each classroom focuses on one subject! 🎯',
    
    keyConcepts: [
      {
        icon: 'star' as const,
        title: 'Project vs App',
        description: 'A PROJECT is your entire website. An APP is one feature within that website.',
        example: 'Project = Instagram, Apps = photos, users, messages, stories'
      },
      {
        icon: 'zap' as const,
        title: 'Reusable Apps',
        description: 'Apps can be used in multiple projects! Build once, use everywhere!',
        example: 'Create a "comments" app and use it in blog, photos, videos'
      },
      {
        icon: 'target' as const,
        title: 'App Components',
        description: 'Each app has models (data), views (logic), templates (HTML), and more!',
        example: 'Blog app: Post model, list_view, post_detail.html'
      },
      {
        icon: 'rocket' as const,
        title: 'Modular Design',
        description: 'Breaking features into apps makes your code organized and easy to manage!',
        example: 'Like having folders for different school subjects'
      }
    ],
    
    visualFlow: {
      title: 'Creating a New App - Complete Process',
      description: 'Step-by-step: from command to working app!',
      direction: 'vertical' as const,
      steps: [
        {
          icon: '⌨️',
          title: 'Run Command',
          description: 'Type: python manage.py startapp blog'
        },
        {
          icon: '📂',
          title: 'Folder Created',
          description: 'Django creates a blog/ folder with files'
        },
        {
          icon: '⚙️',
          title: 'Add to INSTALLED_APPS',
          description: 'Register app in settings.py'
        },
        {
          icon: '💾',
          title: 'Create Models',
          description: 'Define your data structure in models.py'
        },
        {
          icon: '🗺️',
          title: 'Set Up URLs',
          description: 'Create urls.py and connect to main project'
        },
        {
          icon: '👁️',
          title: 'Write Views',
          description: 'Add functions in views.py'
        },
        {
          icon: '✅',
          title: 'App Ready!',
          description: 'Your new feature is ready to use!'
        }
      ]
    },
    
    stepByStep: {
      title: '🎯 Complete Guide: Creating Your First App',
      steps: [
        {
          title: 'Stop Your Server',
          description: 'Before creating an app, stop your development server if it\'s running. Press Ctrl+C in the terminal where the server is running.',
          note: 'You can\'t type commands while the server is running!'
        },
        {
          title: 'Navigate to Project Root',
          description: 'Make sure you\'re in the folder where manage.py is located. This is your project root.',
          code: `# Check if you're in the right place
ls manage.py    # Mac/Linux
dir manage.py   # Windows

# You should see the file listed`,
          language: 'bash',
          note: 'If you don\'t see manage.py, use cd to navigate to the right folder!'
        },
        {
          title: 'Create the App',
          description: 'Use the startapp command to create a new app. Let\'s create a blog app!',
          code: `python manage.py startapp blog

# This creates a new folder called 'blog' with:
# - models.py (for database models)
# - views.py (for logic)  
# - admin.py (for admin panel)
# - tests.py (for testing)
# - And more!`,
          language: 'bash',
          note: 'App names should be lowercase, use underscores for multiple words: my_cool_app'
        },
        {
          title: 'Register the App',
          description: 'Django needs to know your app exists! Add it to INSTALLED_APPS in settings.py.',
          code: `# File: mysite/settings.py

INSTALLED_APPS = [
    'django.contrib.admin',
    'django.contrib.auth',
    'django.contrib.contenttypes',
    'django.contrib.sessions',
    'django.contrib.messages',
    'django.contrib.staticfiles',
    # Add your app here! 👇
    'blog',  # Your new app!
]`,
          language: 'python',
          note: 'Don\'t forget the comma after your app name! Python lists need commas.'
        },
        {
          title: 'Create a Simple Model',
          description: 'Let\'s create a basic model in our blog app to store blog posts.',
          code: `# File: blog/models.py

from django.db import models

class Post(models.Model):
    title = models.CharField(max_length=200)
    content = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)
    
    def __str__(self):
        return self.title  # Shows title in admin

# Save the file!`,
          language: 'python',
          note: 'models.Model gives your class superpowers - it becomes a database table!'
        },
        {
          title: 'Create and Run Migrations',
          description: 'Migrations tell Django to create the database table for your model.',
          code: `# Step 1: Create migration files
python manage.py makemigrations

# You'll see:
# Migrations for 'blog':
#   blog/migrations/0001_initial.py
#     - Create model Post

# Step 2: Apply migrations
python manage.py migrate

# Database updated! ✅`,
          language: 'bash',
          note: 'Run makemigrations THEN migrate - in that order! Think: create blueprint → build building'
        },
        {
          title: 'Register Model in Admin',
          description: 'So we can see and manage posts in the Django admin panel.',
          code: `# File: blog/admin.py

from django.contrib import admin
from .models import Post

admin.site.register(Post)

# Now you can manage posts in the admin! 🎉`,
          language: 'python',
          note: 'The dot in ".models" means "in this app\'s models file"'
        },
        {
          title: 'Test Your App',
          description: 'Start the server and visit the admin panel to see your new model!',
          code: `# Start the development server
python manage.py runserver

# Visit in browser:
http://127.0.0.1:8000/admin/

# Login with your superuser account
# You'll see "Posts" in the admin! Click to add posts!`,
          language: 'bash',
          note: 'If you haven\'t created a superuser yet, run: python manage.py createsuperuser'
        }
      ]
    },
    
    demonstrations: [
      {
        title: 'Project vs App - Visual Example',
        description: 'Understanding the difference between a Django project and its apps',
        visualDescription: 'Think of it like a pizza restaurant: The RESTAURANT (project) has different SECTIONS (apps) - Kitchen (food app), Tables (reservations app), Cash Register (payments app)',
        inputExample: `Django Project: "Instagram"

Apps Inside:
- users (profiles, authentication)
- photos (upload, filter, save)
- stories (24-hour posts)  
- messages (direct messaging)
- likes (hearts, comments)`,
        outputExample: `Each app is independent but works together:

users app → handles login ✅
photos app → uses users to know who uploaded ✅
messages app → uses users to connect people ✅
likes app → connects users with photos ✅

Modular and organized! 🎯`,
        codeExample: `# Project Structure
instagram_project/
├── manage.py
├── instagram/          # Project settings
│   ├── settings.py
│   └── urls.py
├── users/              # Users app
│   ├── models.py       # User profiles
│   ├── views.py        # Login, signup
│   └── urls.py
├── photos/             # Photos app
│   ├── models.py       # Photo model
│   ├── views.py        # Upload, view
│   └── urls.py
└── messages/           # Messages app
    ├── models.py       # Message model
    ├── views.py        # Send, receive
    └── urls.py

Each app focused on ONE thing! Perfect! 👌`
      }
    ],
    
    quiz: {
      questions: [
        {
          question: 'What\'s the difference between a Django PROJECT and an APP?',
          options: [
            {
              text: 'A project contains multiple apps; apps are individual features',
              isCorrect: true,
              explanation: 'Exactly! A project is your entire website, and apps are features within it. Like a school (project) with classrooms (apps)!'
            },
            {
              text: 'They are the same thing',
              isCorrect: false,
              explanation: 'Not quite! A project is the whole website, apps are features inside it. Try again!'
            },
            {
              text: 'Apps contain multiple projects',
              isCorrect: false,
              explanation: 'Actually it\'s the opposite! Projects contain apps, not the other way around!'
            },
            {
              text: 'Apps are for mobile, projects for web',
              isCorrect: false,
              explanation: 'No! Both work for web. Apps are features, projects are whole websites!'
            }
          ],
          hint: 'Think about a school building (project) and its classrooms (apps)'
        },
        {
          question: 'What command creates a new Django app?',
          options: [
            {
              text: 'python manage.py startapp appname',
              isCorrect: true,
              explanation: 'Perfect! This is the correct command to create a new app in your project!'
            },
            {
              text: 'django-admin startapp appname',
              isCorrect: false,
              explanation: 'Close! django-admin is for creating projects. Use manage.py for apps!'
            },
            {
              text: 'python manage.py createapp appname',
              isCorrect: false,
              explanation: 'Almost! It\'s "startapp" not "createapp". Try again!'
            },
            {
              text: 'pip install appname',
              isCorrect: false,
              explanation: 'pip install is for downloading packages, not creating apps!'
            }
          ],
          hint: 'It uses manage.py and the word "start"'
        },
        {
          question: 'After creating an app, what must you do in settings.py?',
          options: [
            {
              text: 'Add it to INSTALLED_APPS list',
              isCorrect: true,
              explanation: 'Correct! Django needs to know your app exists, so add it to INSTALLED_APPS!'
            },
            {
              text: 'Delete the SECRET_KEY',
              isCorrect: false,
              explanation: 'Never delete SECRET_KEY! You need to add your app to INSTALLED_APPS!'
            },
            {
              text: 'Change DEBUG to False',
              isCorrect: false,
              explanation: 'Keep DEBUG = True during development. You need to add the app to INSTALLED_APPS!'
            },
            {
              text: 'Nothing, it works automatically',
              isCorrect: false,
              explanation: 'You must register it! Add your app name to the INSTALLED_APPS list!'
            }
          ],
          hint: 'Django has a list of apps it knows about - where would that list be?'
        }
      ]
    },
    
    sections: [
      // ... original sections remain here ...
    ],
    
    challenge: 'Create TWO apps: "portfolio" (to show your projects) and "contact" (for a contact form). What models would each need? Try drawing a diagram! 🎨'
  }
};
