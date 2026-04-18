import { BrainCircuit } from "lucide-react";
interface AiLoaderProps {
  title: string;
  info?: string;
}

export const AiLoader = ({ title, info }: AiLoaderProps) => {
  return (
    <div className="flex flex-col items-center justify-center space-y-6 py-12">
      <div className="relative flex h-16 w-16 items-center justify-center">
        <div className="absolute h-full w-full animate-ping [animation-duration:2s] rounded-full bg-primary/20 opacity-75"></div>
        <div className="relative h-10 w-10 rounded-full bg-primary shadow-xl flex items-center justify-center">
          <BrainCircuit className="h-4 w-4 text-primary-foreground" />
        </div>
      </div>
      <div className="text-center">
        <h3 className="text-lg font-medium tracking-tight text-foreground">
          {title}
        </h3>
        <p className="text-sm text-muted-foreground animate-pulse mt-1">
          {info}
        </p>
      </div>
      <div className="w-48 h-px bg-border relative overflow-hidden">
        <div
          className="absolute inset-0 bg-primary/40 animate-[loading_1.5s_infinite_ease-in-out]"
          style={{ width: "30%", left: "-30%" }}
        ></div>
      </div>
      <style jsx>{`
        @keyframes loading {
          0% {
            left: -30%;
          }
          100% {
            left: 100%;
          }
        }
      `}</style>
    </div>
  );
};
