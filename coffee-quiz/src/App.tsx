import { useState } from 'react'
import { Coffee, Heart, Sun, Moon, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Label } from '@/components/ui/label'
import { Progress } from '@/components/ui/progress'
import './App.css'

type Question = {
  id: number
  question: string
  options: { value: string; label: string; icon: JSX.Element }[]
}

type CoffeeResult = {
  name: string
  description: string
  fact: string
  image: string
}

const questions: Question[] = [
  {
    id: 1,
    question: 'Когда вы предпочитаете пить кофе?',
    options: [
      { value: 'morning', label: 'Утром, чтобы проснуться', icon: <Sun className="w-5 h-5" /> },
      { value: 'afternoon', label: 'Днём для энергии', icon: <Coffee className="w-5 h-5" /> },
      { value: 'evening', label: 'Вечером для удовольствия', icon: <Moon className="w-5 h-5" /> },
    ]
  },
  {
    id: 2,
    question: 'Какой вкус вы предпочитаете?',
    options: [
      { value: 'strong', label: 'Крепкий и насыщенный', icon: <Sparkles className="w-5 h-5" /> },
      { value: 'balanced', label: 'Сбалансированный', icon: <Heart className="w-5 h-5" /> },
      { value: 'mild', label: 'Мягкий и нежный', icon: <Coffee className="w-5 h-5" /> },
    ]
  },
  {
    id: 3,
    question: 'Как вы относитесь к молоку в кофе?',
    options: [
      { value: 'no-milk', label: 'Только чёрный кофе', icon: <Coffee className="w-5 h-5" /> },
      { value: 'little-milk', label: 'Немного молока', icon: <Heart className="w-5 h-5" /> },
      { value: 'lots-milk', label: 'Много молока и пены', icon: <Sparkles className="w-5 h-5" /> },
    ]
  },
  {
    id: 4,
    question: 'Какой размер порции вам нравится?',
    options: [
      { value: 'small', label: 'Маленькая (30-60 мл)', icon: <Coffee className="w-5 h-5" /> },
      { value: 'medium', label: 'Средняя (120-180 мл)', icon: <Heart className="w-5 h-5" /> },
      { value: 'large', label: 'Большая (250+ мл)', icon: <Sun className="w-5 h-5" /> },
    ]
  },
  {
    id: 5,
    question: 'Для какого настроения вам нужен кофе?',
    options: [
      { value: 'energy', label: 'Нужна энергия', icon: <Sparkles className="w-5 h-5" /> },
      { value: 'relax', label: 'Хочу расслабиться', icon: <Moon className="w-5 h-5" /> },
      { value: 'enjoy', label: 'Просто насладиться', icon: <Heart className="w-5 h-5" /> },
    ]
  },
]

const coffeeResults: Record<string, CoffeeResult> = {
  espresso: {
    name: 'Эспрессо',
    description: 'Вам подходит классический эспрессо! Вы цените крепкий, насыщенный вкус и любите начинать день с энергичного старта.',
    fact: 'Удивительный факт: Слово "эспрессо" происходит от итальянского "esprimere" (выжимать). Идеальный эспрессо готовится за 25-30 секунд, а температура воды должна быть 90-95°C. В одной порции эспрессо содержится меньше кофеина, чем в чашке фильтр-кофе, но концентрация намного выше!',
    image: '/images/espresso.jpg'
  },
  cappuccino: {
    name: 'Капучино',
    description: 'Вам идеально подходит капучино! Вы любите баланс между крепким кофе и нежной молочной пеной.',
    fact: 'Удивительный факт: Название "капучино" происходит от монахов-капуцинов, чьи рясы имели цвет, похожий на кофе с молоком. Традиционный капучино состоит из трёх равных частей: эспрессо, горячего молока и молочной пены. В Италии капучино пьют только до 11 утра - после этого времени считается моветоном!',
    image: '/images/latte-art.jpg'
  },
  americano: {
    name: 'Американо',
    description: 'Ваш выбор - американо! Вы предпочитаете мягкий вкус кофе в большом объёме, чтобы наслаждаться напитком подольше.',
    fact: 'Удивительный факт: Американо появился во время Второй мировой войны, когда американские солдаты в Италии разбавляли крепкий эспрессо водой, чтобы получить напиток, похожий на привычный им фильтр-кофе. Интересно, что в Италии его называют "caffè americano", а в США просто "americano". Он содержит столько же кофеина, как эспрессо, но вкус мягче!',
    image: '/images/coffee-beans.jpg'
  },
  latte: {
    name: 'Латте',
    description: 'Латте - ваш идеальный кофе! Вы любите нежный молочный вкус с лёгким оттенком кофе.',
    fact: 'Удивительный факт: Настоящее название этого напитка - "caffè latte" (кофе с молоком). Если в Италии вы закажете просто "латте", вам принесут стакан молока! Латте-арт (рисунки на пене) появился в 1980-х годах в Сиэтле. Профессиональные бариста могут создавать невероятно сложные рисунки, от простых сердечек до портретов!',
    image: '/images/latte-art.jpg'
  },
  coldBrew: {
    name: 'Колд брю',
    description: 'Вам подходит колд брю! Вы цените мягкий, сладковатый вкус холодного кофе без кислинки.',
    fact: 'Удивительный факт: Колд брю готовится методом холодной экстракции в течение 12-24 часов! Благодаря этому в напитке на 67% меньше кислоты, чем в обычном кофе. Колд брю содержит больше кофеина, чем эспрессо! Этот метод приготовления был изобретён в Японии в 1600-х годах и назывался "кёто" (Kyoto-style coffee).',
    image: '/images/coffee-beans.jpg'
  }
}

function App() {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<Record<number, string>>({})
  const [showResult, setShowResult] = useState(false)
  const [selectedAnswer, setSelectedAnswer] = useState('')

  const handleAnswer = () => {
    if (!selectedAnswer) return
    
    const newAnswers = { ...answers, [questions[currentQuestion].id]: selectedAnswer }
    setAnswers(newAnswers)
    setSelectedAnswer('')

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    } else {
      setShowResult(true)
    }
  }

  const calculateResult = (): CoffeeResult => {
    const answerValues = Object.values(answers)
    
    const hasStrongPreference = answerValues.includes('strong') || answerValues.includes('energy')
    const hasNoMilk = answerValues.includes('no-milk')
    const hasSmallSize = answerValues.includes('small')
    const hasLotsMilk = answerValues.includes('lots-milk')
    const hasLargeSize = answerValues.includes('large')
    const hasMildPreference = answerValues.includes('mild')
    const hasRelaxMood = answerValues.includes('relax')

    if (hasNoMilk && hasSmallSize && hasStrongPreference) {
      return coffeeResults.espresso
    } else if (hasLotsMilk && (hasLargeSize || hasMildPreference)) {
      return coffeeResults.latte
    } else if (hasLotsMilk && !hasLargeSize) {
      return coffeeResults.cappuccino
    } else if (hasRelaxMood || hasLargeSize) {
      return coffeeResults.americano
    } else if (hasMildPreference) {
      return coffeeResults.coldBrew
    } else {
      return coffeeResults.cappuccino
    }
  }

  const resetQuiz = () => {
    setCurrentQuestion(0)
    setAnswers({})
    setShowResult(false)
    setSelectedAnswer('')
  }

  const progress = ((currentQuestion + 1) / questions.length) * 100

  if (showResult) {
    const result = calculateResult()
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-amber-100 flex items-center justify-center p-4">
        <Card className="w-full max-w-2xl shadow-2xl">
          <CardHeader className="text-center pb-2">
            <Coffee className="w-16 h-16 mx-auto mb-4 text-amber-700" />
            <CardTitle className="text-4xl font-bold text-amber-900 mb-2">Ваш кофе: {result.name}</CardTitle>
            <CardDescription className="text-lg">{result.description}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="rounded-lg overflow-hidden shadow-lg">
              <img 
                src={result.image} 
                alt={result.name}
                className="w-full h-80 object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'https://placehold.co/800x400/png?text=Coffee'
                }}
              />
            </div>
            <div className="bg-amber-50 p-6 rounded-lg border-2 border-amber-200">
              <h3 className="text-xl font-semibold text-amber-900 mb-3 flex items-center gap-2">
                <Sparkles className="w-6 h-6" />
                Удивительный факт
              </h3>
              <p className="text-gray-700 leading-relaxed">{result.fact}</p>
            </div>
            <Button 
              onClick={resetQuiz} 
              className="w-full bg-amber-700 hover:bg-amber-800 text-white text-lg py-6"
            >
              Пройти тест заново
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-amber-100 flex items-center justify-center p-4">
      <Card className="w-full max-w-2xl shadow-2xl">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            <Coffee className="w-12 h-12 text-amber-700" />
          </div>
          <CardTitle className="text-3xl font-bold text-amber-900">Какой кофе вам подходит?</CardTitle>
          <CardDescription className="text-base mt-2">
            Ответьте на {questions.length} вопросов, чтобы узнать свой идеальный кофе
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <div className="flex justify-between text-sm text-gray-600">
              <span>Вопрос {currentQuestion + 1} из {questions.length}</span>
              <span>{Math.round(progress)}%</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>

          <div className="space-y-6">
            <h3 className="text-xl font-semibold text-gray-800">
              {questions[currentQuestion].question}
            </h3>

            <RadioGroup value={selectedAnswer} onValueChange={setSelectedAnswer}>
              <div className="space-y-3">
                {questions[currentQuestion].options.map((option) => (
                  <div key={option.value} className="flex items-center space-x-3 p-4 rounded-lg border-2 border-gray-200 hover:border-amber-300 hover:bg-amber-50 transition-all cursor-pointer">
                    <RadioGroupItem value={option.value} id={option.value} />
                    <Label 
                      htmlFor={option.value} 
                      className="flex items-center gap-3 cursor-pointer flex-1"
                    >
                      <span className="text-amber-700">{option.icon}</span>
                      <span className="text-base">{option.label}</span>
                    </Label>
                  </div>
                ))}
              </div>
            </RadioGroup>
          </div>

          <Button 
            onClick={handleAnswer} 
            disabled={!selectedAnswer}
            className="w-full bg-amber-700 hover:bg-amber-800 disabled:bg-gray-300 text-white text-lg py-6"
          >
            {currentQuestion === questions.length - 1 ? 'Узнать результат' : 'Следующий вопрос'}
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}

export default App
