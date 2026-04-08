import React, { useMemo } from 'react';
import { useCreatorStore } from '@/state/useCreatorStore';
import { CardShell } from '@/components/recipient/CardShell';
import { GiphySelector } from '@/components/creator/GiphySelector';
import { PaletteSelector } from '@/components/creator/PaletteSelector';
import { ATOMO_THEMES } from '@/styles/themes';
import styles from './Creator.module.css';

export default function Creator() {
  const { 
    question, setQuestion, 
    giphyId, setGiphy, 
    themeId, setTheme,
    recipientName, setRecipient 
  } = useCreatorStore();

  const currentTheme = useMemo(() => {
    return ATOMO_THEMES.find(t => t.id === themeId) || ATOMO_THEMES[0];
  }, [themeId]);

  const handleFinish = () => {
    // Basic validation
    if (!question || !giphyId) {
      alert('Por favor, preencha a pergunta e escolha um GIF!');
      return;
    }
    // Logic for next phase: Redirect to checkout
    alert('Pronto para o checkout! (Próxima fase)');
  };

  return (
    <div className={styles.container}>
      {/* Editor Panel */}
      <aside className={styles.editor}>
        <div className={styles.editorHeader}>
          <h2 className={styles.editorTitle}>Configure seu Cartão</h2>
          <p className={styles.editorSubtitle}>Personalize a experiência do seu convidado.</p>
        </div>

        <div className={styles.scrollArea}>
          <section className={styles.section}>
            <label className={styles.label}>O que você quer perguntar?</label>
            <input 
              className={styles.input} 
              type="text" 
              value={question} 
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="Ex: Bora liberar esse caneco?"
            />
          </section>

          <section className={styles.section}>
            <label className={styles.label}>Para quem é?</label>
            <input 
              className={styles.input} 
              type="text" 
              value={recipientName} 
              onChange={(e) => setRecipient(e.target.value)}
              placeholder="Nome do destinatário (opcional)"
            />
          </section>

          <section className={styles.section}>
            <label className={styles.label}>Escolha a vibe (GIF)</label>
            <GiphySelector onSelect={(url) => setGiphy(url)} selectedUrl={giphyId} />
          </section>

          <section className={styles.section}>
            <label className={styles.label}>Escolha o ambiente (Paleta)</label>
            <PaletteSelector selectedId={themeId} onSelect={(id) => setTheme(id)} />
          </section>

          <section className={styles.section}>
            <label className={styles.label}>Minigames (Fixos no MVP)</label>
            <div className={styles.minigameList}>
              <span>01. Slippery</span>
              <span>02. Find NO</span>
              <span>03. Rain</span>
              <span>04. Puzzle</span>
              <span>05. Path</span>
            </div>
          </section>
        </div>

        <button className={styles.finishBtn} onClick={handleFinish} type="button">
          Continuar para Checkout — R$ 9,90
        </button>
      </aside>

      {/* Preview Area */}
      <main 
        className={styles.previewArea} 
        style={{ background: currentTheme.background }}
      >
        <div className={styles.previewLabels}>
          <span className={styles.badge}>Preview Final</span>
          <p className={styles.previewDesc}>É assim que seu cartão vai aparecer.</p>
        </div>
        
        <CardShell 
          question={question}
          minigameName="01. Slippery Button"
          currentStep={1}
          totalSteps={5}
        >
          <div className={styles.cardPreviewContent}>
            {giphyId ? (
              <img src={giphyId} alt="Selected GIF" className={styles.cardGif} />
            ) : (
              <div className={styles.gifPlaceholder}>Seu GIF aparecerá aqui</div>
            )}
            
            <div className={styles.previewButtons}>
              <div className={styles.mockBtnSim}>SIM</div>
              <div className={styles.mockBtnNao}>NÃO</div>
            </div>
          </div>
        </CardShell>
      </main>
    </div>
  );
}
