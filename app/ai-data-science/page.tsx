import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { InfoCard } from "@/components/info-card";
import { BrainCircuit, Eye, Sigma, Workflow, BarChart3, FlaskConical } from "lucide-react";

const items = [
  [BrainCircuit, "Artificial intelligence", "Integrate intelligent capabilities into useful applications and workflows.", ["Python", "AI APIs", "Model integration"]],
  [Eye, "Computer vision", "Explore image-based analysis, feature extraction and inference workflows.", ["OpenCV", "ONNX Runtime", "Image processing"]],
  [Sigma, "Quantitative computing", "Apply mathematical and statistical techniques to structured problems.", ["NumPy", "SciPy", "Statistical methods"]],
  [Workflow, "Automation", "Reduce repetitive work through scripts, APIs and intelligent workflows.", ["Python scripting", "FastAPI", "Task automation"]],
  [BarChart3, "Data analytics", "Clean, analyse and communicate information through clear visual summaries.", ["Pandas", "Data visualization", "Exploratory analysis"]],
  [FlaskConical, "Research & experimentation", "Prototype ideas, compare approaches and evaluate outcomes transparently.", ["Experiments", "Model evaluation", "Reproducibility"]]
] as const;

export default function AIPage() {
  return <><PageHero kicker="AI · DATA SCIENCE · COMPUTATIONAL METHODS" title="Turning data into useful intelligence." intro="A space for practical experimentation with Python, statistical analysis, machine learning, computer vision and automation."/><section className="container section-block"><SectionHeading kicker="TECHNICAL FOCUS" title="Explore, model, evaluate."/><div className="capability-grid">{items.map(([icon,title,text,tags]) => <InfoCard key={title} icon={icon} title={title} text={text} tags={[...tags]}/>)}</div><div className="notice-panel"><strong>Research integrity</strong><p>Models, predictions and analytical outputs will be presented with their assumptions, data sources and limitations. No unvalidated model will be described as production-ready.</p></div></section></>;
}
