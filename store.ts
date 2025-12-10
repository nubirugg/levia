import { create } from "zustand"
// Browser has crypto globally available

export interface Habit {
  id: string
  name: string
  emoji: string
  description?: string
  category: "morning" | "afternoon" | "evening" | "anytime"
  frequency:
    | "daily"
    | "weekdays"
    | "weekends"
    | "monday"
    | "tuesday"
    | "wednesday"
    | "thursday"
    | "friday"
    | "saturday"
    | "sunday"
    | "custom"
  time?: string
  duration?: number // Duration in minutes
  customDays?: number[] // 0-6 for custom frequency
  completedDates: string[]
  createdAt: string
  streak: number
}

export interface User {
  name: string
  createdAt: string
  isPremium: boolean
  premiumUntil?: string
  onboardingCompleted: boolean
  lastCheckIn?: string
  lastMood?: string
  leviaMessagesToday: number
  leviaLastMessageDate?: string
  // Propriedades adicionais
  pearls?: number
  avatar?: string
  currentStreak?: number
  has_seen_post_quiz_tutorial?: boolean
}

export interface CheckInEntry {
  date: string
  mood: string
  energy: number
  note?: string
}

interface UserStore {
  user: User | null
  habits: Habit[]
  checkIns: CheckInEntry[]
  loadUser: () => void
  saveUser: (user: User) => void
  updateUser: (updates: Partial<User>) => void
  hasCompletedOnboarding: () => boolean
  addHabit: (habit: Omit<Habit, "id" | "completedDates" | "createdAt" | "streak">) => boolean
  removeHabit: (id: string) => void
  toggleHabitCompletion: (id: string, date: string) => void
  getHabitsForToday: () => Habit[]
  getCompletedToday: () => number
  getTotalHabits: () => number
  getTotalHabitsCompleted: () => number
  getMaxStreak: () => number
  canAddMoreHabits: () => boolean
  addCheckIn: (entry: Omit<CheckInEntry, "date">) => void
  getRecentCheckIns: () => CheckInEntry[]
  upgradeToPremium: () => void
  setHasSeenPostQuizTutorial: (seen: boolean) => void
  canUseLevIA: () => boolean
  incrementLeviaMessages: () => void
  getRemainingLeviaMessages: () => number
  getCompletionRate: () => number
  initializeSuccessHabits: () => void
  addVitalityHabit: (name: string, emoji: string, description: string) => boolean
  addPearls: (amount: number) => void
  getPearls: () => number
}

const STORAGE_KEY = "levia_user"
const HABITS_KEY = "levia_habits"
const CHECKINS_KEY = "levia_checkins"
const FREE_HABIT_LIMIT = 3
const FREE_LEVIA_LIMIT = 5

const fixDuplicateIds = (habits: Habit[]): Habit[] => {
  const seenIds = new Set<string>()
  let hasChanges = false

  const fixedHabits = habits.map((habit, index) => {
    if (seenIds.has(habit.id)) {
      // Duplicate ID found - generate new unique ID
      hasChanges = true
      return {
        ...habit,
        id: `habit-fixed-${index}-${Date.now()}-${Math.random().toString(36).substring(2, 11)}`,
      }
    }
    seenIds.add(habit.id)
    return habit
  })

  if (hasChanges) {
    // Fixed duplicate IDs
  }

  return fixedHabits
}

const DEFAULT_SUCCESS_HABITS: Omit<Habit, "id" | "completedDates" | "createdAt" | "streak">[] = [
  {
    name: "Beber 1 copo d'água",
    emoji: "💧",
    category: "morning",
    frequency: "daily",
  },
  {
    name: "Arrumar a cama",
    emoji: "🛏️",
    category: "morning",
    frequency: "daily",
  },
  {
    name: "Skincare Rápido / Protetor",
    emoji: "✨",
    category: "morning",
    frequency: "daily",
  },
]

export const useUserStore = create<UserStore>((set, get) => ({
  user: null,
  habits: [],
  checkIns: [],

  loadUser: () => {
    if (typeof window === "undefined") return

    const storedUser = localStorage.getItem(STORAGE_KEY)
    const storedHabits = localStorage.getItem(HABITS_KEY)
    const storedCheckIns = localStorage.getItem(CHECKINS_KEY)

    if (storedUser) {
      set({ user: JSON.parse(storedUser) })
    } else {
      const defaultUser: User = {
        name: "",
        createdAt: new Date().toISOString(),
        isPremium: false,
        onboardingCompleted: false,
        leviaMessagesToday: 0,
      }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultUser))
      set({ user: defaultUser })
    }

    if (storedHabits) {
      let habits = JSON.parse(storedHabits)
      if (habits.length === 0) {
        get().initializeSuccessHabits()
      } else {
        habits = fixDuplicateIds(habits)
        localStorage.setItem(HABITS_KEY, JSON.stringify(habits))
        set({ habits })
      }
    } else {
      get().initializeSuccessHabits()
    }

    if (storedCheckIns) {
      set({ checkIns: JSON.parse(storedCheckIns) })
    }
  },

  saveUser: (user: User) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(user))
    set({ user })
  },

  updateUser: (updates: Partial<User>) => {
    const currentUser = get().user
    if (currentUser) {
      const updatedUser = { ...currentUser, ...updates }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedUser))
      set({ user: updatedUser })
    }
  },

  hasCompletedOnboarding: () => {
    return get().user?.onboardingCompleted ?? false
  },

  addHabit: (habitData) => {
    const { habits, user } = get()

    if (!user?.isPremium && habits.length >= FREE_HABIT_LIMIT) {
      return false
    }

    const newHabit: Habit = {
      ...habitData,
      id: `habit-${Date.now()}-${Math.random().toString(36).substring(2, 11)}`,
      completedDates: [],
      createdAt: new Date().toISOString(),
      streak: 0,
    }


    const updatedHabits = [...habits, newHabit]
    localStorage.setItem(HABITS_KEY, JSON.stringify(updatedHabits))
    set({ habits: updatedHabits })
    
    // Disparar evento
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('habitsUpdated'))
    }
    
    return true
  },

  removeHabit: (id: string) => {
    const updatedHabits = get().habits.filter((h) => h.id !== id)
    localStorage.setItem(HABITS_KEY, JSON.stringify(updatedHabits))
    set({ habits: updatedHabits })
    
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('habitsUpdated'))
    }
  },

  toggleHabitCompletion: (id: string, date: string) => {

    const updatedHabits = get().habits.map((habit) => {
      if (habit.id !== id) return habit


      const isCompleted = habit.completedDates.includes(date)
      let completedDates: string[]
      let streak = habit.streak

      if (isCompleted) {
        // Desmarcando
        completedDates = habit.completedDates.filter((d) => d !== date)
        streak = Math.max(0, streak - 1)
      } else {
        // Marcando como completo
        completedDates = [...habit.completedDates, date]
        const today = new Date().toDateString()
        
        if (date === today) {
          streak = habit.streak + 1
          
          // Award pearls (simplificado - 5 pérolas por hábito)
          if (typeof window !== 'undefined') {
            const currentPearls = parseInt(localStorage.getItem('levia_total_pearls') || '0')
            const newPearls = currentPearls + 5
            localStorage.setItem('levia_total_pearls', newPearls.toString())
            
            // Update streak
            const currentStreak = parseInt(localStorage.getItem('levia_current_streak') || '0')
            localStorage.setItem('levia_current_streak', (currentStreak + 1).toString())
            localStorage.setItem('levia_streak_date', today)
          }
        }
      }

      return { ...habit, completedDates, streak }
    })

    // Salvar no localStorage
    if (typeof window !== 'undefined') {
      localStorage.setItem(HABITS_KEY, JSON.stringify(updatedHabits))
    }
    
    // Atualizar store
    set({ habits: updatedHabits })
    
    // Disparar evento global
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('habitsUpdated', { detail: { habits: updatedHabits } }))
    }
  },

  getHabitsForToday: () => {
    const habits = get().habits
    const today = new Date()
    const dayOfWeek = today.getDay() // 0 = Sunday, 1 = Monday, etc.
    const dayNames = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"]
    const todayName = dayNames[dayOfWeek]
    const isWeekend = dayOfWeek === 0 || dayOfWeek === 6
    const isWeekday = !isWeekend

    const filteredHabits = habits.filter((habit) => {
      switch (habit.frequency) {
        case "daily":
          return true
        case "weekdays":
          return isWeekday
        case "weekends":
          return isWeekend
        case "monday":
        case "tuesday":
        case "wednesday":
        case "thursday":
        case "friday":
        case "saturday":
        case "sunday":
          return habit.frequency === todayName
        default:
          return true
      }
    })

    // Sort by time if available, then by category order
    const categoryOrder = { morning: 0, afternoon: 1, evening: 2, anytime: 3 }
    return filteredHabits.sort((a, b) => {
      if (a.time && b.time) {
        return a.time.localeCompare(b.time)
      }
      if (a.time && !b.time) return -1
      if (!a.time && b.time) return 1
      return categoryOrder[a.category] - categoryOrder[b.category]
    })
  },

  getCompletedToday: () => {
    const today = new Date().toDateString()
    return get()
      .getHabitsForToday()
      .filter((h) => h.completedDates.includes(today)).length
  },

  getTotalHabits: () => {
    return get().getHabitsForToday().length
  },

  getTotalHabitsCompleted: () => {
    const habits = get().habits
    return habits.reduce((total, habit) => total + habit.completedDates.length, 0)
  },

  getMaxStreak: () => {
    const habits = get().habits
    if (habits.length === 0) return 0
    return Math.max(...habits.map((h) => h.streak))
  },

  canAddMoreHabits: () => {
    const { habits, user } = get()
    if (user?.isPremium) return true
    return habits.length < FREE_HABIT_LIMIT
  },

  addCheckIn: (entry) => {
    const newEntry: CheckInEntry = {
      ...entry,
      date: new Date().toISOString(),
    }
    const updatedCheckIns = [newEntry, ...get().checkIns].slice(0, 30)
    localStorage.setItem(CHECKINS_KEY, JSON.stringify(updatedCheckIns))
    localStorage.setItem("levia_last_checkin", new Date().toDateString())
    
    // Award 10 pearls for daily check-in! 💎
    if (typeof window !== 'undefined') {
      const lastCheckInDate = localStorage.getItem('levia_checkin_pearls_date')
      const today = new Date().toDateString()
      if (lastCheckInDate !== today) {
        const currentPearls = parseInt(localStorage.getItem('levia_total_pearls') || '0')
        localStorage.setItem('levia_total_pearls', (currentPearls + 10).toString())
        localStorage.setItem('levia_checkin_pearls_date', today)
      }
    }
    
    set({ checkIns: updatedCheckIns })
  },

  getRecentCheckIns: () => {
    return get().checkIns.slice(0, 7)
  },

  upgradeToPremium: () => {
    const { updateUser } = get()
    updateUser({
      isPremium: true,
      premiumUntil: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString(),
    })
  },

  setHasSeenPostQuizTutorial: (seen: boolean) => {
    const { updateUser } = get()
    updateUser({
      has_seen_post_quiz_tutorial: seen,
    })
  },

  canUseLevIA: () => {
    const { user, updateUser } = get()
    if (!user) return false
    if (user.isPremium) return true

    const today = new Date().toDateString()

    if (user.leviaLastMessageDate !== today) {
      updateUser({ leviaMessagesToday: 0, leviaLastMessageDate: today })
      return true
    }

    return user.leviaMessagesToday < FREE_LEVIA_LIMIT
  },

  incrementLeviaMessages: () => {
    const { user, updateUser } = get()
    if (!user || user.isPremium) return

    const today = new Date().toDateString()
    const currentCount = user.leviaLastMessageDate === today ? user.leviaMessagesToday : 0

    updateUser({
      leviaMessagesToday: currentCount + 1,
      leviaLastMessageDate: today,
    })
  },

  getRemainingLeviaMessages: () => {
    const { user } = get()
    if (!user) return FREE_LEVIA_LIMIT
    if (user.isPremium) return Number.POSITIVE_INFINITY

    const today = new Date().toDateString()
    if (user.leviaLastMessageDate !== today) return FREE_LEVIA_LIMIT

    return Math.max(0, FREE_LEVIA_LIMIT - user.leviaMessagesToday)
  },

  getCompletionRate: () => {
    const habitsToday = get().getHabitsForToday()
    if (habitsToday.length === 0) return 0
    const today = new Date().toDateString()
    const completed = habitsToday.filter((h) => h.completedDates.includes(today)).length
    return Math.round((completed / habitsToday.length) * 100)
  },

  initializeSuccessHabits: () => {
    const successHabits: Habit[] = DEFAULT_SUCCESS_HABITS.map((habit, index) => ({
      ...habit,
      id: `habit-${index}-${Date.now()}-${Math.random().toString(36).substring(2, 11)}`,
      completedDates: [],
      createdAt: new Date().toISOString(),
      streak: 0,
    }))

    localStorage.setItem(HABITS_KEY, JSON.stringify(successHabits))
    set({ habits: successHabits })
  },

  addVitalityHabit: (name: string, emoji: string, description: string) => {
    const { habits, user } = get()

    // Check if already exists
    if (habits.some((h) => h.name === name)) {
      return false
    }

    if (!user?.isPremium && habits.length >= FREE_HABIT_LIMIT) {
      return false
    }

    const newHabit: Habit = {
      id: `vitality-${Date.now()}-${Math.random().toString(36).substring(2, 11)}`,
      name,
      emoji,
      category: "anytime",
      frequency: "daily",
      completedDates: [],
      createdAt: new Date().toISOString(),
      streak: 0,
    }

    const updatedHabits = [...habits, newHabit]
    localStorage.setItem(HABITS_KEY, JSON.stringify(updatedHabits))
    set({ habits: updatedHabits })
    return true
  },

  // Adicionar pérolas (para roleta, gifts, etc)
  addPearls: (amount: number) => {
    if (amount <= 0) return
    const currentPearls = parseInt(localStorage.getItem('levia_total_pearls') || '0')
    const newTotal = currentPearls + amount
    localStorage.setItem('levia_total_pearls', newTotal.toString())
  },

  // Obter total de pérolas
  getPearls: () => {
    return parseInt(localStorage.getItem('levia_total_pearls') || '0')
  },
}))
