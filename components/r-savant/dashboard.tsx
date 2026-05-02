"use client"

import { useState, useEffect, useCallback } from "react"
import { cn } from "@/lib/utils"
import { XPProgressBar } from "./xp-progress-bar"
import { SyllabusSidebar } from "./syllabus-sidebar"
import { LessonContent } from "./lesson-content"
import { CodeLab } from "./code-lab"
import { SuccessModal } from "./success-modal"
import { Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import type { LearningProgress, Module } from "@/hooks/use-learning-progress"

// Lesson content data mapped by lesson ID
const LESSON_CONTENT: Record<string, { 
  title: string
  content: Array<{ type: "paragraph" | "heading" | "definition" | "code" | "tip" | "warning"; text?: string; term?: string; definition?: string; code?: string; language?: string; level?: 2 | 3 }>
  initialCode: string
  hint: string
  validator: (code: string) => boolean
  badgeName: string
  badgeDescription: string
}> = {
  "1-3": {
    title: "Basic R Syntax",
    content: [
      { type: "paragraph", text: "R is a powerful programming language designed specifically for statistical computing and graphics. It provides a wide variety of statistical and graphical techniques, and is highly extensible through packages contributed by researchers worldwide." },
      { type: "heading", text: "Understanding R Syntax", level: 2 },
      { type: "paragraph", text: "R syntax is relatively straightforward, especially for those familiar with other programming languages. At its core, R operates on objects and functions, with a clean and expressive syntax that makes data manipulation intuitive." },
      { type: "definition", term: "Assignment Operator", definition: "In R, the <- operator is used to assign values to variables. While = can also be used, <- is preferred by the R community and is considered more idiomatic." },
      { type: "code", code: "# Creating a variable\nmy_variable <- 42\n\n# Printing the value\nprint(my_variable)", language: "R" },
      { type: "paragraph", text: "Functions in R are called using parentheses, with arguments separated by commas. R has thousands of built-in functions, and you can create your own to extend its functionality." },
      { type: "tip", text: "Always use descriptive variable names in your R code. Instead of 'x' or 'temp', use names like 'patient_age' or 'temperature_celsius' to make your code self-documenting." },
      { type: "heading", text: "Your First R Exercise", level: 2 },
      { type: "paragraph", text: "Now it's time to practice! In the code editor to the right, create a variable called 'sample_mean' and assign it the mean of the numbers 10, 20, and 30 using the mean() function with c() to create a vector." },
      { type: "warning", text: "Remember that R is case-sensitive. 'Mean' and 'mean' are different identifiers. Always use lowercase for built-in functions." },
    ],
    initialCode: `# Calculate the mean of 10, 20, and 30
# Store the result in a variable called sample_mean

# Your code here:
`,
    hint: "Use the mean() function with c() to create a vector. Example: mean(c(1, 2, 3))",
    validator: (code: string) => code.includes("sample_mean") && code.includes("mean") && code.includes("c(") && code.includes("10") && code.includes("20") && code.includes("30"),
    badgeName: "Syntax Scholar",
    badgeDescription: "Mastered fundamental R syntax concepts"
  },
  "1-4": {
    title: "Variables & Types",
    content: [
      { type: "paragraph", text: "In R, variables are used to store data values. Unlike many other programming languages, R does not require you to declare a variable's type explicitly. R automatically determines the type based on the value assigned." },
      { type: "heading", text: "Data Types in R", level: 2 },
      { type: "paragraph", text: "R has several fundamental data types that form the building blocks of all data structures. Understanding these types is essential for effective data manipulation." },
      { type: "definition", term: "Numeric", definition: "Numbers with decimal points (also known as doubles). This is the default type for numbers in R. Example: 3.14, -2.5" },
      { type: "definition", term: "Integer", definition: "Whole numbers without decimal points. You must explicitly declare integers using the L suffix. Example: 42L, -10L" },
      { type: "definition", term: "Character", definition: "Text strings enclosed in quotes (single or double). Example: 'Hello', \"World\"" },
      { type: "definition", term: "Logical", definition: "Boolean values representing TRUE or FALSE. Often used in conditional statements and filtering." },
      { type: "code", code: "# Different data types\nmy_numeric <- 3.14\nmy_integer <- 42L\nmy_character <- \"Hello R!\"\nmy_logical <- TRUE\n\n# Check the type\nclass(my_numeric)  # \"numeric\"\nclass(my_integer)  # \"integer\"", language: "R" },
      { type: "tip", text: "Use the class() function to check the type of any variable. Use typeof() for a more detailed type description." },
      { type: "heading", text: "Exercise: Working with Types", level: 2 },
      { type: "paragraph", text: "Create a character variable called 'greeting' that contains the text \"Hello, R!\" and print its class using the class() function." },
    ],
    initialCode: `# Create a character variable called greeting
# Then print its class

# Your code here:
`,
    hint: "Create a variable with <- and use quotes for text. Then use class(greeting) to check its type.",
    validator: (code: string) => code.includes("greeting") && (code.includes('"Hello, R!"') || code.includes("'Hello, R!'")) && code.includes("class"),
    badgeName: "Type Master",
    badgeDescription: "Learned to work with R data types"
  },
  "2-1": {
    title: "Vectors",
    content: [
      { type: "paragraph", text: "Vectors are the most fundamental data structure in R. A vector is a one-dimensional array that holds elements of the same type. Almost everything in R is built on vectors." },
      { type: "heading", text: "Creating Vectors", level: 2 },
      { type: "paragraph", text: "The most common way to create a vector is using the c() function, which combines values into a vector. You can also use functions like seq() and rep() for creating patterned vectors." },
      { type: "code", code: "# Creating vectors with c()\nnumbers <- c(1, 2, 3, 4, 5)\nnames <- c(\"Alice\", \"Bob\", \"Charlie\")\n\n# Using seq() for sequences\nsequence <- seq(1, 10, by = 2)  # 1, 3, 5, 7, 9\n\n# Using rep() for repetition\nrepeated <- rep(\"R\", 3)  # \"R\", \"R\", \"R\"", language: "R" },
      { type: "definition", term: "Vector Indexing", definition: "Access vector elements using square brackets []. R uses 1-based indexing, meaning the first element is at position 1, not 0." },
      { type: "tip", text: "You can access multiple elements at once using a vector of indices: numbers[c(1, 3, 5)] returns the 1st, 3rd, and 5th elements." },
      { type: "heading", text: "Exercise: Vector Operations", level: 2 },
      { type: "paragraph", text: "Create a vector called 'scores' containing the values 85, 92, 78, 96, 88. Then calculate and print the sum using the sum() function." },
    ],
    initialCode: `# Create a vector called scores with values: 85, 92, 78, 96, 88
# Calculate the sum of all scores

# Your code here:
`,
    hint: "Use c() to create the vector and sum() to add all elements together.",
    validator: (code: string) => code.includes("scores") && code.includes("c(") && code.includes("sum") && code.includes("85") && code.includes("92"),
    badgeName: "Vector Virtuoso",
    badgeDescription: "Mastered vector creation and operations"
  },
  "2-2": {
    title: "Lists",
    content: [
      { type: "paragraph", text: "While vectors can only hold elements of the same type, lists in R can contain elements of different types. Lists are incredibly flexible and can even contain other lists, making them perfect for complex data structures." },
      { type: "heading", text: "Creating and Accessing Lists", level: 2 },
      { type: "code", code: "# Creating a list\nstudent <- list(\n  name = \"Alice\",\n  age = 22,\n  grades = c(85, 92, 88),\n  enrolled = TRUE\n)\n\n# Accessing elements\nstudent$name        # \"Alice\"\nstudent[[\"age\"]]    # 22\nstudent[[3]]        # c(85, 92, 88)", language: "R" },
      { type: "definition", term: "Named Elements", definition: "List elements can have names, accessed using $ or [[\"name\"]]. This makes lists self-documenting and easier to work with." },
      { type: "warning", text: "Remember: [[ ]] returns the element itself, while [ ] returns a sublist. This distinction is important when working with lists." },
      { type: "heading", text: "Exercise: Creating Lists", level: 2 },
      { type: "paragraph", text: "Create a list called 'book' with three named elements: title (\"R Programming\"), pages (350), and available (TRUE). Then print the title using the $ operator." },
    ],
    initialCode: `# Create a list called book with:
# - title: "R Programming"
# - pages: 350
# - available: TRUE

# Your code here:
`,
    hint: "Use list(name = value, ...) to create a named list. Access elements with $.",
    validator: (code: string) => code.includes("book") && code.includes("list(") && code.includes("title") && code.includes("$"),
    badgeName: "List Luminary",
    badgeDescription: "Learned to work with R lists"
  },
  "2-3": {
    title: "Data Frames",
    content: [
      { type: "paragraph", text: "Data frames are the most important data structure for data analysis in R. A data frame is a table where each column can contain different types of data (numeric, character, logical), but all columns must have the same length." },
      { type: "heading", text: "Creating Data Frames", level: 2 },
      { type: "code", code: "# Creating a data frame\ndf <- data.frame(\n  name = c(\"Alice\", \"Bob\", \"Charlie\"),\n  age = c(25, 30, 35),\n  score = c(85, 92, 78)\n)\n\n# View the data frame\nprint(df)", language: "R" },
      { type: "definition", term: "Data Frame", definition: "A two-dimensional tabular data structure where columns are variables and rows are observations. Think of it as a spreadsheet in R." },
      { type: "tip", text: "Use str(df) to see the structure of your data frame, including column types and sample values." },
      { type: "heading", text: "Exercise: Create a Data Frame", level: 2 },
      { type: "paragraph", text: "Create a data frame called 'students' with columns: name (Alice, Bob), grade (A, B), and score (95, 85). Then print it." },
    ],
    initialCode: `# Create a data frame called students
# with columns: name, grade, score

# Your code here:
`,
    hint: "Use data.frame(column1 = c(...), column2 = c(...), ...) to create a data frame.",
    validator: (code: string) => code.includes("students") && code.includes("data.frame") && code.includes("name") && code.includes("grade"),
    badgeName: "Data Frame Master",
    badgeDescription: "Learned to create and manipulate data frames"
  },
  "2-4": {
    title: "Matrices",
    content: [
      { type: "paragraph", text: "Matrices are two-dimensional arrays where all elements must be of the same type. They are essential for mathematical operations and linear algebra in R." },
      { type: "heading", text: "Creating Matrices", level: 2 },
      { type: "code", code: "# Creating a matrix\nm <- matrix(1:9, nrow = 3, ncol = 3)\nprint(m)\n\n# Matrix operations\nt(m)      # Transpose\nm %*% m   # Matrix multiplication", language: "R" },
      { type: "definition", term: "Matrix", definition: "A 2D array with rows and columns where all elements are of the same data type. Created using the matrix() function." },
      { type: "heading", text: "Exercise: Create a Matrix", level: 2 },
      { type: "paragraph", text: "Create a 2x3 matrix called 'my_matrix' containing numbers 1 through 6, filled by row." },
    ],
    initialCode: `# Create a 2x3 matrix called my_matrix
# containing numbers 1-6, filled by row

# Your code here:
`,
    hint: "Use matrix(data, nrow, ncol, byrow = TRUE) to fill by row.",
    validator: (code: string) => code.includes("my_matrix") && code.includes("matrix") && code.includes("byrow"),
    badgeName: "Matrix Maven",
    badgeDescription: "Mastered matrix creation and operations"
  },
  "3-1": {
    title: "Descriptive Statistics",
    content: [
      { type: "paragraph", text: "Descriptive statistics summarize and describe the main features of a dataset. R provides powerful built-in functions for calculating these statistics." },
      { type: "heading", text: "Common Statistical Functions", level: 2 },
      { type: "code", code: "data <- c(12, 15, 18, 22, 25, 28, 30)\n\nmean(data)    # Average: 21.43\nmedian(data)  # Middle value: 22\nsd(data)      # Standard deviation: 6.73\nvar(data)     # Variance: 45.29\nsummary(data) # Full summary", language: "R" },
      { type: "definition", term: "Standard Deviation", definition: "A measure of how spread out the values are from the mean. A low SD means values are close to the mean." },
      { type: "tip", text: "Use summary() for a quick overview of any numeric vector - it shows min, max, quartiles, mean, and median." },
      { type: "heading", text: "Exercise: Calculate Statistics", level: 2 },
      { type: "paragraph", text: "Given the data vector c(10, 20, 30, 40, 50), calculate and print the mean and standard deviation." },
    ],
    initialCode: `# Create a vector with values 10, 20, 30, 40, 50
# Calculate the mean and standard deviation

# Your code here:
`,
    hint: "Use mean() and sd() functions on your vector.",
    validator: (code: string) => code.includes("mean") && code.includes("sd") && code.includes("c("),
    badgeName: "Statistics Scholar",
    badgeDescription: "Learned descriptive statistics in R"
  },
  "3-2": {
    title: "Hypothesis Testing",
    content: [
      { type: "paragraph", text: "Hypothesis testing is a statistical method used to make decisions about population parameters based on sample data. R provides comprehensive tools for various statistical tests." },
      { type: "heading", text: "T-Tests in R", level: 2 },
      { type: "code", code: "# One-sample t-test\ndata <- c(23, 25, 28, 30, 32)\nt.test(data, mu = 25)\n\n# Two-sample t-test\ngroup1 <- c(20, 22, 24)\ngroup2 <- c(28, 30, 32)\nt.test(group1, group2)", language: "R" },
      { type: "definition", term: "P-value", definition: "The probability of obtaining results at least as extreme as the observed results, assuming the null hypothesis is true. Typically, p < 0.05 is considered statistically significant." },
      { type: "heading", text: "Exercise: Perform a T-Test", level: 2 },
      { type: "paragraph", text: "Create a vector called 'sample_data' with values 45, 48, 52, 55, 50 and perform a one-sample t-test to check if the mean equals 50." },
    ],
    initialCode: `# Create sample_data with values: 45, 48, 52, 55, 50
# Perform a one-sample t-test with mu = 50

# Your code here:
`,
    hint: "Use t.test(data, mu = value) for a one-sample t-test.",
    validator: (code: string) => code.includes("sample_data") && code.includes("t.test") && code.includes("mu"),
    badgeName: "Hypothesis Hero",
    badgeDescription: "Mastered hypothesis testing in R"
  },
  "3-3": {
    title: "Regression Analysis",
    content: [
      { type: "paragraph", text: "Linear regression models the relationship between a dependent variable and one or more independent variables. R's lm() function makes regression analysis straightforward." },
      { type: "heading", text: "Linear Regression", level: 2 },
      { type: "code", code: "# Simple linear regression\nx <- c(1, 2, 3, 4, 5)\ny <- c(2, 4, 5, 4, 5)\n\nmodel <- lm(y ~ x)\nsummary(model)\n\n# Predict new values\npredict(model, data.frame(x = 6))", language: "R" },
      { type: "definition", term: "R-squared", definition: "A statistical measure that represents the proportion of variance in the dependent variable explained by the independent variable(s). Ranges from 0 to 1." },
      { type: "heading", text: "Exercise: Build a Regression Model", level: 2 },
      { type: "paragraph", text: "Create vectors x = c(1,2,3,4,5) and y = c(2,4,6,8,10), then build a linear model and print its summary." },
    ],
    initialCode: `# Create x and y vectors
# Build a linear model: y ~ x
# Print the summary

# Your code here:
`,
    hint: "Use lm(y ~ x) to create the model, then summary(model) to see details.",
    validator: (code: string) => code.includes("lm(") && code.includes("summary") && code.includes("x") && code.includes("y"),
    badgeName: "Regression Researcher",
    badgeDescription: "Completed the statistical analysis module"
  }
}

interface DashboardProps {
  className?: string
  initialProgress: LearningProgress
  onProgressChange: (progress: Partial<LearningProgress>) => Promise<void>
}

export function Dashboard({ className, initialProgress, onProgressChange }: DashboardProps) {
  const [modules, setModules] = useState<Module[]>(initialProgress.modules)
  const [currentLesson, setCurrentLesson] = useState(initialProgress.currentLesson)
  const [showSuccess, setShowSuccess] = useState(false)
  const [xp, setXp] = useState(initialProgress.xp)
  const [level, setLevel] = useState(initialProgress.level)
  const [streak, setStreak] = useState(initialProgress.streak)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  // Save progress when modules, xp, level, or currentLesson changes
  const saveProgress = useCallback(async (newModules: Module[], newCurrentLesson: string, newXp: number, newLevel: number) => {
    await onProgressChange({
      modules: newModules,
      currentLesson: newCurrentLesson,
      xp: newXp,
      level: newLevel,
      streak
    })
  }, [onProgressChange, streak])

  const handleLessonSelect = async (lessonId: string) => {
    const newModules = modules.map(module => ({
      ...module,
      lessons: module.lessons.map(lesson => ({
        ...lesson,
        isActive: lesson.id === lessonId
      }))
    }))
    setModules(newModules)
    setCurrentLesson(lessonId)
    setMobileMenuOpen(false)
    
    // Save progress
    await saveProgress(newModules, lessonId, xp, level)
  }

  const handleRunCode = async (code: string): Promise<{ output: string; success: boolean }> => {
    // Simulate code execution
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    const lessonData = LESSON_CONTENT[currentLesson]
    if (!lessonData) {
      return {
        output: "> " + code.split("\n").filter(l => l.trim()).join("\n> "),
        success: false
      }
    }
    
    // Check using the lesson's validator
    const hasCorrectAnswer = lessonData.validator(code)
    
    if (hasCorrectAnswer) {
      // Simulate successful R output based on lesson
      const outputs: Record<string, string> = {
        "1-3": "> sample_mean <- mean(c(10, 20, 30))\n> print(sample_mean)\n[1] 20",
        "1-4": "> greeting <- \"Hello, R!\"\n> class(greeting)\n[1] \"character\"",
        "2-1": "> scores <- c(85, 92, 78, 96, 88)\n> sum(scores)\n[1] 439",
        "2-2": "> book <- list(title = \"R Programming\", pages = 350, available = TRUE)\n> book$title\n[1] \"R Programming\"",
        "2-3": "> students <- data.frame(name = c(\"Alice\", \"Bob\"), grade = c(\"A\", \"B\"), score = c(95, 85))\n> print(students)\n    name grade score\n1  Alice     A    95\n2    Bob     B    85",
        "2-4": "> my_matrix <- matrix(1:6, nrow = 2, ncol = 3, byrow = TRUE)\n> print(my_matrix)\n     [,1] [,2] [,3]\n[1,]    1    2    3\n[2,]    4    5    6",
        "3-1": "> data <- c(10, 20, 30, 40, 50)\n> mean(data)\n[1] 30\n> sd(data)\n[1] 15.81139",
        "3-2": "> sample_data <- c(45, 48, 52, 55, 50)\n> t.test(sample_data, mu = 50)\n\n\tOne Sample t-test\n\ndata:  sample_data\nt = 0, df = 4, p-value = 1\n95% CI: [44.76, 55.24]",
        "3-3": "> x <- c(1,2,3,4,5)\n> y <- c(2,4,6,8,10)\n> model <- lm(y ~ x)\n> summary(model)\n\nCoefficients:\n            Estimate\n(Intercept)     0\nx               2\n\nR-squared: 1"
      }
      return {
        output: outputs[currentLesson] || "> Code executed successfully!",
        success: true
      }
    }
    
    // Simulate R-like output for incorrect code
    return {
      output: "> " + code.split("\n").filter(l => l.trim() && !l.trim().startsWith("#")).join("\n> ") + "\n\nHint: " + lessonData.hint,
      success: false
    }
  }

  const handleSuccess = async () => {
    const newXp = xp + 150
    const newLevel = Math.floor(newXp / 1000) + 1
    setShowSuccess(true)
    setXp(newXp)
    setLevel(newLevel)
  }

  const handleNextLesson = async () => {
    // First, mark current lesson as 100% mastery, unlock and activate the next lesson
    let nextLessonId: string | null = null
    let foundCurrent = false
    
    const updatedModules = modules.map(module => ({
      ...module,
      lessons: module.lessons.map(lesson => {
        // Mark current lesson as complete
        if (lesson.id === currentLesson) {
          foundCurrent = true
          return { ...lesson, mastery: 100, isActive: false }
        }
        // Find, unlock, and set next lesson as active
        if (foundCurrent && !nextLessonId) {
          nextLessonId = lesson.id
          return { ...lesson, isLocked: false, isActive: true }
        }
        return { ...lesson, isActive: false }
      })
    }))
    
    setModules(updatedModules)
    setShowSuccess(false)
    
    const newLessonId = nextLessonId || currentLesson
    if (nextLessonId) {
      setCurrentLesson(nextLessonId)
    }
    
    // Save progress to database
    await saveProgress(updatedModules, newLessonId, xp, level)
  }

  const currentLessonContent = LESSON_CONTENT[currentLesson]

  const SidebarContent = (
    <SyllabusSidebar
      modules={modules}
      streak={streak}
      onLessonSelect={handleLessonSelect}
      className="h-full"
    />
  )

  return (
    <div className={cn("h-screen flex flex-col bg-background", className)}>
      {/* XP Progress Bar */}
      <XPProgressBar currentXP={xp} maxXP={5000} level={level} />

      {/* Main content area */}
      <div className="flex-1 flex min-h-0">
        {/* Mobile menu button */}
        <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
          <SheetTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="fixed top-16 left-4 z-50 lg:hidden bg-card border border-border shadow-sm"
            >
              <Menu className="w-5 h-5" />
              <span className="sr-only">Toggle syllabus menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-64 p-0">
            {SidebarContent}
          </SheetContent>
        </Sheet>

        {/* Desktop sidebar */}
        <div className="hidden lg:block">
          {SidebarContent}
        </div>

        {/* Middle column - Lesson Content */}
        {currentLessonContent && (
          <LessonContent
            key={currentLesson + "-content"}
            title={currentLessonContent.title}
            content={currentLessonContent.content}
            className="hidden md:flex md:flex-1 lg:flex-none lg:w-[400px] xl:w-[480px]"
          />
        )}

        {/* Right column - Code Lab */}
        {currentLessonContent && (
          <CodeLab
            key={currentLesson + "-lab"}
            initialCode={currentLessonContent.initialCode}
            hint={currentLessonContent.hint}
            onRunCode={handleRunCode}
            onSuccess={handleSuccess}
            className="flex-1"
          />
        )}
      </div>

      {/* Success Modal */}
      {currentLessonContent && (
        <SuccessModal
          open={showSuccess}
          onClose={() => setShowSuccess(false)}
          onNextLesson={handleNextLesson}
          lessonTitle={currentLessonContent.title}
          xpEarned={150}
          badgeName={currentLessonContent.badgeName}
          badgeDescription={currentLessonContent.badgeDescription}
        />
      )}
    </div>
  )
}
