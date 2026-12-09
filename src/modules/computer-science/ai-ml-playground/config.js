import { createInteractiveTopic } from '../../shared/createInteractiveTopic.js';

const bi = (en, hi) => ({ en, hi });
const topic = createInteractiveTopic({
  id: 'ai-ml-playground', tier: 'advanced', order: 9, iconName: 'TrendingUp', accent: 'emerald',
  category: bi('Machine learning foundations', 'मशीन लर्निंग आधार'), difficulty: bi('Advanced', 'उन्नत'), readTime: bi('~10 mins', '~10 मिनट'),
  title: bi('AI / ML Playground', 'AI / ML प्लेग्राउंड'),
  description: bi('Explore how learning rate, model capacity, and noisy data influence a simplified training surface and loss curve.', 'Learning rate, model क्षमता और noisy data सरल training surface तथा loss curve को कैसे बदलते हैं, जानें।'),
  learningFocus: bi('Interpret optimization progress and reason about underfitting, overfitting, learning-rate instability, and train/test separation.', 'Optimization प्रगति समझें और underfitting, overfitting, learning-rate अस्थिरता तथा train/test अलगाव पर विचार करें।'),
  keywords: bi(['AI', 'machine learning', 'supervised learning', 'gradient descent', 'gradient', 'learning rate', 'loss function', 'loss curve', 'epochs', 'model complexity', 'underfitting', 'overfitting', 'regularization', 'dataset noise', 'train test split', 'generalization', 'decision boundary'], ['AI', 'मशीन लर्निंग', 'supervised learning', 'gradient descent', 'gradient', 'learning rate', 'loss function', 'loss curve', 'epochs', 'model complexity', 'underfitting', 'overfitting', 'regularization', 'dataset noise', 'train test split', 'generalization', 'decision boundary']),
  analogy: bi('Training is iterative hill descent: each update follows a gradient estimate, while noise and model capacity shape the path and generalization.', 'Training क्रमिक ढलान उतरना है: हर update gradient estimate पर चलता है; noise और क्षमता पथ व generalization बदलते हैं।'),
  sliders: [
    { key: 'learningRate', min: 1, max: 100, step: 1, defaultValue: 50, unit: '%', label: bi('Learning rate', 'Learning rate'), description: bi('Very small steps learn slowly; overly large steps may overshoot.', 'बहुत छोटे कदम धीमे सीखते; बहुत बड़े कदम overshoot कर सकते हैं।'), formatValue: (v) => `${v}%` },
    { key: 'modelComplexity', min: 1, max: 100, step: 1, defaultValue: 50, unit: '', label: bi('Model complexity / epochs', 'Model complexity / epochs'), description: bi('Change capacity and training duration proxy.', 'Capacity और training duration का proxy बदलें।'), formatValue: (v) => `${v}% capacity` },
    { key: 'noise', min: 0, max: 100, step: 1, defaultValue: 20, unit: '%', label: bi('Dataset noise / train-test split', 'Dataset noise / train-test split'), description: bi('Increase noise to test sensitivity and generalization risk.', 'Sensitivity और generalization risk जाँचने के लिए noise बढ़ाएँ।'), formatValue: (v) => `${v}% noise` },
  ],
  presets: [
    { id: 'steady-learning', title: bi('Steady training', 'स्थिर training'), badge: bi('Balanced', 'संतुलित'), description: bi('Use moderate learning rate, capacity, and noise.', 'मध्यम learning rate, capacity और noise रखें।'), values: { learningRate: 45, modelComplexity: 50, noise: 15 } },
    { id: 'overshoot', title: bi('Learning-rate overshoot', 'Learning-rate overshoot'), badge: bi('Unstable steps', 'अस्थिर कदम'), description: bi('Raise the learning rate to see instability risk.', 'अस्थिरता जोखिम देखने के लिए learning rate बढ़ाएँ।'), values: { learningRate: 95, modelComplexity: 50, noise: 20 } },
    { id: 'noisy-complex', title: bi('Noisy complex model', 'Noisy complex model'), badge: bi('Generalization risk', 'Generalization जोखिम'), description: bi('Combine higher capacity with noisy observations.', 'अधिक capacity को noisy observations से जोड़ें।'), values: { learningRate: 40, modelComplexity: 90, noise: 80 } },
  ],
  inBrief: {
    whatHappens: bi('A learning algorithm updates model parameters to reduce an objective such as loss over training data.', 'Learning algorithm training data पर loss जैसे objective घटाने के लिए model parameters update करता है।'),
    whyItMatters: bi('Learning rate affects update size; model capacity affects what patterns can be represented; noisy data limits reliable signal.', 'Learning rate update आकार बदलता; model capacity representable patterns; noisy data विश्वसनीय signal सीमित करता है।'),
    homeostasis: bi('A train/test split estimates generalization on held-out data; repeatedly tuning to the test set leaks information.', 'Train/test split held-out data पर generalization का अनुमान देता है; test set पर बार-बार tuning information leak करती है।'),
    examTakeaway: bi('Training loss alone is insufficient: compare validation/test performance to detect overfitting and use an appropriate learning rate.', 'केवल training loss पर्याप्त नहीं: overfitting पहचानने और उचित learning rate हेतु validation/test performance तुलना करें।'),
    keyRules: bi('Gradient descent updates parameters opposite the loss gradient; learning rate sets step size. Compare training and validation performance: a widening gap can signal overfitting.', 'Gradient descent loss gradient के विपरीत parameters बदलता है; learning rate कदम का आकार तय करता है। Training और validation परिणाम तुलना करें: बढ़ता अंतर overfitting का संकेत हो सकता है।'),
    commonMistakes: bi('Do not choose a model by training loss alone, tune repeatedly on the test set, or assume more epochs and model complexity always improve generalization.', 'केवल training loss से model न चुनें, test set पर बार-बार tuning न करें, और अधिक epochs या complexity को हमेशा बेहतर generalization न मानें।'),
  },
  quiz: [
    { question: bi('What can an excessively large learning rate cause?', 'बहुत बड़ा learning rate क्या कर सकता है?'), options: { en: ['Overshooting or unstable updates', 'Guaranteed perfect generalization', 'No parameter updates', 'More training data'], hi: ['Overshooting या अस्थिर updates', 'Perfect generalization की गारंटी', 'कोई parameter update नहीं', 'अधिक training data'] }, correctIndex: 0, explanation: bi('Large steps can jump across a minimum or diverge.', 'बड़े कदम minimum पार कर सकते या diverge हो सकते हैं।') },
    { question: bi('Why hold out test data?', 'Test data अलग क्यों रखते हैं?'), options: { en: ['Estimate performance on unseen examples', 'Increase training-set size after every check', 'Guarantee zero error', 'Replace model validation entirely'], hi: ['अनदेखे examples पर performance अनुमान', 'हर check के बाद training set बढ़ाना', 'शून्य error की गारंटी', 'Model validation पूरी तरह बदलना'] }, correctIndex: 0, explanation: bi('Held-out data offers an estimate of generalization to unseen samples.', 'Held-out data अनदेखे samples पर generalization का अनुमान देता है।') },
    { question: bi('What is a sign of overfitting?', 'Overfitting का संकेत क्या है?'), options: { en: ['Training improves while held-out performance worsens', 'Both train and test data disappear', 'The learning rate is zero forever', 'The model has no parameters'], hi: ['Training सुधरे पर held-out performance बिगड़े', 'Train और test data गायब', 'Learning rate हमेशा शून्य', 'Model में parameters नहीं'] }, correctIndex: 0, explanation: bi('Overfitting captures training-specific patterns that do not generalize.', 'Overfitting training-विशिष्ट patterns सीखता है जो generalize नहीं करते।') },
  ],
  activity: {
    mode: 'practice',
    steps: { en: ['Predict whether the chosen learning rate gives small or unstable updates.', 'Adjust model capacity and noise; inspect the loss response.', 'Explain why held-out evaluation is needed before claiming generalization.'], hi: ['चुने learning rate से छोटे या अस्थिर updates का अनुमान लगाएँ।', 'Model capacity और noise बदलकर loss प्रतिक्रिया देखें।', 'Generalization दावा करने से पहले held-out evaluation की जरूरत बताएँ।'] },
    tutorHint: bi('Compare training behavior with held-out behavior; a falling training loss alone is not proof of generalization.', 'Training और held-out व्यवहार तुलना करें; घटता training loss generalization का प्रमाण नहीं।'),
    challenge: bi('Find a stable setting and explain one remaining source of uncertainty.', 'स्थिर setting खोजें और अनिश्चितता का एक शेष स्रोत बताएँ।'),
  },
  reportSummary: bi('ML experiment: record learning rate, capacity, noise, training response, generalization caveat, and next validation step.', 'ML प्रयोग: learning rate, capacity, noise, training प्रतिक्रिया, generalization सीमा और अगला validation step दर्ज करें।'),
});

export const DEFAULT_PARAMS = topic.DEFAULT_PARAMS;
export const CONFIG = topic.CONFIG;
