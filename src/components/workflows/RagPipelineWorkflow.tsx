import type { WorkflowPlayerState } from '../../hooks/useWorkflowPlayer';
import { SvgArrowDefs, WorkflowEdge, WorkflowNodeBox, type NodeTone } from './svgPrimitives';

interface Props {
  player: WorkflowPlayerState;
  accentHex: string;
}

/**
 * Interactive SVG workflow animation for the privacy-first local RAG system
 * illustrating Phase 1 (offline PDF -> FAISS) and Phase 2 (single-pass LCEL
 * retrieval, grounding, local LLM factory, and 2-signal evaluation gate).
 */
export function RagPipelineWorkflow({ player, accentHex }: Props) {
  const sid = player.scenario.id;
  const step = player.stepIndex;

  const isIngest = sid === 'offline-ingest';
  const isQuery = sid === 'lcel-query';

  const pdfTone: NodeTone = isIngest && step === 0 ? 'accent' : 'idle';
  const chunkTone: NodeTone = isIngest && step === 1 ? 'warn' : 'idle';
  const embedTone: NodeTone = isIngest && step === 2 ? 'accent' : 'idle';
  const faissTone: NodeTone =
    (isIngest && step === 3) || (isQuery && step === 0) ? 'success' : 'idle';

  const uiTone: NodeTone = isQuery && step === 0 ? 'accent' : 'idle';
  const lcelTone: NodeTone =
    isQuery && (step === 1 || step === 3) ? 'warn' : 'idle';
  const llmTone: NodeTone = isQuery && step === 2 ? 'accent' : 'idle';

  return (
    <div className="dot-canvas overflow-x-auto rounded-xl border border-[#CBD5E1] bg-slate-50/90 p-3 dark:border-[#314158] dark:bg-[#020618]">
      <svg
        viewBox="0 0 760 280"
        className="h-auto min-w-[640px] w-full select-none"
        role="img"
        aria-label="Local RAG ingestion and single-pass LCEL query diagram"
      >
        <SvgArrowDefs prefix="rag" accentHex={accentHex} />

        {/* Phase 1: Offline Ingestion Pipeline */}
        <WorkflowNodeBox
          x={16}
          y={18}
          w={158}
          h={100}
          header="1. PyPDFLoader"
          lines={[
            'data/pdfs/*.pdf',
            '1 Document per page',
            'source + page metadata',
          ]}
          badge="Zero Cloud Egress"
          tone={pdfTone}
          accentHex={accentHex}
          active={isIngest && step === 0}
          onClick={() => player.stepTo(0)}
        />

        <WorkflowNodeBox
          x={198}
          y={18}
          w={172}
          h={100}
          header="2. Recursive Chunker"
          lines={[
            'chunk_size = 1000 chars',
            'chunk_overlap = 150 chars',
            'Sequential chunk_id tags',
          ]}
          badge="Sentence Boundary Safe"
          tone={chunkTone}
          accentHex={accentHex}
          active={isIngest && step === 1}
          onClick={() => player.stepTo(isIngest ? 1 : 0)}
        />

        <WorkflowNodeBox
          x={394}
          y={18}
          w={172}
          h={100}
          header="3. CPU Embeddings"
          lines={[
            'all-MiniLM-L6-v2 (~90 MB)',
            '384-dim L2-normalized',
            'Singleton cached loader',
          ]}
          badge="100% Local CPU"
          tone={embedTone}
          accentHex={accentHex}
          active={isIngest && step === 2}
          onClick={() => player.stepTo(isIngest ? 2 : 0)}
        />

        <WorkflowNodeBox
          x={590}
          y={18}
          w={154}
          h={100}
          header="4. FAISS Store"
          lines={[
            'vector_index/index.faiss',
            'vector_index/index.pkl',
            'Persisted across runs',
          ]}
          badge={isQuery && step === 0 ? '1x TOP_K=4 HIT' : 'Disk Persisted'}
          tone={faissTone}
          accentHex={accentHex}
          active={(isIngest && step === 3) || (isQuery && step === 0)}
          onClick={() => player.stepTo(isIngest ? 3 : 0)}
        />

        {/* Phase 2: Online Single-Pass LCEL Query + Evals */}
        <WorkflowNodeBox
          x={16}
          y={156}
          w={178}
          h={104}
          header="Streamlit & ragdoc CLI"
          lines={[
            'app.py chat + source expander',
            'cli.py --top-k 4 --format json',
            'python -m src.evaluate (10 Q&A)',
          ]}
          badge={isQuery && step === 0 ? 'Query Dispatched' : 'Dual UX'}
          tone={uiTone}
          accentHex={accentHex}
          active={isQuery && step === 0}
          onClick={() => player.stepTo(0)}
        />

        <WorkflowNodeBox
          x={222}
          y={156}
          w={290}
          h={104}
          header="Single-Pass LCEL & 2-Signal Eval"
          lines={[
            'retriever.invoke(q) -> 4 exact chunks',
            '[Source: file.pdf | page N] -> ChatPromptTemplate',
            'Eval: kw_coverage >= 0.6 OR cosine_sim >= 0.45',
          ]}
          badge={
            isQuery && step === 3
              ? 'PASS · RAGResult + Citations'
              : 'Zero Citation Drift'
          }
          tone={lcelTone}
          accentHex={accentHex}
          active={isQuery && (step === 1 || step === 3)}
          onClick={() => player.stepTo(isQuery ? 1 : 0)}
        />

        <WorkflowNodeBox
          x={540}
          y={156}
          w={204}
          h={104}
          header="Local LLM Factory"
          lines={[
            'Primary: ChatOllama(llama3)',
            'Fallback: Qwen2.5-1.5B-Instruct',
            'prompt | llm | StrOutputParser()',
          ]}
          badge="Offline Inference"
          tone={llmTone}
          accentHex={accentHex}
          active={isQuery && step === 2}
          onClick={() => player.stepTo(isQuery ? 2 : 0)}
        />

        {/* Phase 1 Edges */}
        <WorkflowEdge
          d="M 174 68 L 194 68"
          prefix="rag"
          tone={chunkTone !== 'idle' ? chunkTone : pdfTone}
          accentHex={accentHex}
          active={isIngest && step <= 1}
        />
        <WorkflowEdge
          d="M 370 68 L 390 68"
          prefix="rag"
          tone={embedTone}
          accentHex={accentHex}
          active={isIngest && (step === 1 || step === 2)}
        />
        <WorkflowEdge
          d="M 566 68 L 586 68"
          prefix="rag"
          tone={faissTone}
          accentHex={accentHex}
          active={isIngest && step >= 2}
        />

        {/* Cross-phase FAISS -> LCEL */}
        <WorkflowEdge
          d="M 667 118 L 667 138 L 367 138 L 367 152"
          prefix="rag"
          tone={isQuery && step === 0 ? 'success' : 'idle'}
          accentHex={accentHex}
          active={isQuery && step === 0}
        />
        {/* UI -> LCEL */}
        <WorkflowEdge
          d="M 194 208 L 218 208"
          prefix="rag"
          tone={uiTone}
          accentHex={accentHex}
          active={isQuery && step === 0}
        />
        {/* LCEL <-> Local LLM */}
        <WorkflowEdge
          d="M 512 196 L 536 196"
          prefix="rag"
          tone={llmTone}
          accentHex={accentHex}
          active={isQuery && (step === 1 || step === 2)}
        />
        <WorkflowEdge
          d="M 540 222 L 516 222"
          prefix="rag"
          tone={isQuery && step === 3 ? 'warn' : 'idle'}
          accentHex={accentHex}
          active={isQuery && step === 3}
          reverse
          dashedIdle
        />
      </svg>
    </div>
  );
}
