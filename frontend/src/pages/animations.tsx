import { NoScriptNotice, Page, PageHeader } from "../components/ui/Page";
import React, { useState, useMemo, useEffect } from "react";
import Layout from "@theme/Layout";
import Heading from "@theme/Heading";
import Translate, { translate } from "@docusaurus/Translate";
import {
  animations,
  getLibraries,
  getAnimationsByLibrary,
  getVideoPath,
} from "@site/src/data/animations";
import styles from "./animations.module.css";

const AnimationsPage = () => {
  const [selectedLibrary, setSelectedLibrary] = useState<string>("");
  const [selectedAnimation, setSelectedAnimation] = useState<string>("");

  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const lib = params.get("library");
      const anim = params.get("animation");

      if (lib && anim) {
        setSelectedLibrary(lib);
        setSelectedAnimation(anim);
      }
    }
  }, []);

  const libraries = useMemo(() => getLibraries(), []);
  const availableAnimations = useMemo(() => {
    if (!selectedLibrary) return [];
    return getAnimationsByLibrary(selectedLibrary);
  }, [selectedLibrary]);

  const currentAnimation = useMemo(() => {
    if (!selectedLibrary || !selectedAnimation) return null;
    return animations.find(
      (anim) =>
        anim.library === selectedLibrary && anim.name === selectedAnimation
    );
  }, [selectedLibrary, selectedAnimation]);

  const handleLibraryChange = (library: string) => {
    setSelectedLibrary(library);
    setSelectedAnimation("");

    // Update URL
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      if (library) {
        url.searchParams.set("library", library);
        url.searchParams.delete("animation");
      } else {
        url.searchParams.delete("library");
        url.searchParams.delete("animation");
      }
      window.history.replaceState({}, "", url);
    }
  };

  const handleAnimationChange = (animationName: string) => {
    setSelectedAnimation(animationName);

    // Update URL
    if (typeof window !== "undefined" && selectedLibrary) {
      const url = new URL(window.location.href);
      url.searchParams.set("library", selectedLibrary);
      if (animationName) {
        url.searchParams.set("animation", animationName);
      } else {
        url.searchParams.delete("animation");
      }
      window.history.replaceState({}, "", url);
    }
  };

  return (
    <Layout
      title={translate({
        id: "animations.layoutTitle",
        message: "Animations",
        description: "Animations page browser title",
      })}
      description={translate({
        id: "animations.layoutDescription",
        message: "Interactive open.mp (SA-MP) animations viewer with video previews",
        description: "Animations page meta description",
      })}
    >
      <Page>
        <PageHeader
          title={
            <Translate id="animations.title" description="Animations page title">
              open.mp Animations Viewer
            </Translate>
          }
          subtitle={
            <Translate id="animations.subtitle" description="Animations page subtitle">
              Browse and preview all available open.mp animations.
            </Translate>
          }
        />

        <NoScriptNotice>
          <Translate id="noscript.animations" description="Shown on the animations viewer when JavaScript is off">
            Previewing animations needs JavaScript.
          </Translate>
        </NoScriptNotice>

            <div className="omp-panel">
              <div className={styles.controls}>
                <div>
                  <label htmlFor="library-select" className="omp-field-label">
                    <Translate id="animations.library" description="Library label">Library:</Translate>
                  </label>
                  <select
                    id="library-select"
                    value={selectedLibrary}
                    onChange={(e) => handleLibraryChange(e.target.value)}
                    className={`omp-select ${styles.select}`}
                  >
                    <option value=""><Translate id="animations.selectLibrary" description="Select library option">Select a library...</Translate></option>
                    {libraries.map((library) => (
                      <option key={library} value={library}>
                        {library}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="animation-select" className="omp-field-label">
                    <Translate id="animations.animation" description="Animation label">Animation:</Translate>
                  </label>
                  <select
                    id="animation-select"
                    value={selectedAnimation}
                    onChange={(e) => handleAnimationChange(e.target.value)}
                    className={`omp-select ${styles.select}`}
                    disabled={!selectedLibrary}
                    key={selectedLibrary}
                  >
                    <option value=""><Translate id="animations.selectAnimation" description="Select animation option">Select an animation...</Translate></option>
                    {availableAnimations.map((animation) => (
                      <option key={animation.name} value={animation.name}>
                        {animation.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {currentAnimation && (
                <>
                  <div className={styles.topSection}>
                    <div className={styles.videoWrapper}>
                        <video
                          src={getVideoPath(
                            currentAnimation.library,
                            currentAnimation.name
                          )}
                          className={styles.animationVideo}
                          controls
                          autoPlay
                          loop
                          muted
                          playsInline
                          onError={(e) => {
                            const target = e.target as HTMLVideoElement;
                            target.style.display = "none";
                            const errorDiv = document.createElement("div");
                            errorDiv.className = styles.errorMessage;
                            errorDiv.textContent = translate({
                              id: "animations.videoUnavailable",
                              message: "Video not available",
                              description: "Fallback message when an animation video fails to load",
                            });
                            target.parentNode?.appendChild(errorDiv);
                          }}
                        />
                    </div>

                    <div>
                      <div className="omp-rows">
                        <div className="omp-row">
                          <strong><Translate id="animations.index" description="Index label">Index:</Translate></strong> {currentAnimation.index}
                        </div>
                        {currentAnimation.frames > 0 && (
                          <div className="omp-row">
                            <strong><Translate id="animations.frames" description="Frames label">Frames:</Translate></strong> {currentAnimation.frames}
                          </div>
                        )}
                        {currentAnimation.duration > 0 && (
                          <div className="omp-row">
                            <strong><Translate id="animations.duration" description="Duration label">Duration:</Translate></strong> {currentAnimation.duration}{" "}
                            <Translate id="animations.seconds" description="Seconds label">seconds</Translate>
                          </div>
                        )}
                        <div className="omp-row">
                          <strong><Translate id="animations.description" description="Description label">Description:</Translate></strong>{" "}
                          {currentAnimation.description}
                        </div>
                        {currentAnimation.notes && (
                          <div className="omp-row">
                            <strong><Translate id="animations.notes" description="Notes label">Notes:</Translate></strong> {currentAnimation.notes}
                          </div>
                        )}
                        <div className={styles.credits}>
                          <p>
                            <Translate id="animations.videoCredits" description="Video credits label">Video credits:</Translate>{" "}
                            <a
                              href="https://github.com/leamir/samp-animation-videos"
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              leamir
                            </a>
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className={styles.codeExample}>
                    <Heading as="h3"><Translate id="animations.usageExamples" description="Usage examples heading">Usage Examples:</Translate></Heading>
                    <pre className="omp-code">
                      <code>
                        {`${translate({
                          id: "animations.code.forPlayers",
                          message: "// For players",
                          description: "Comment in animation usage example for player animations",
                        })}
ApplyAnimation(playerid, "${currentAnimation.library}", "${currentAnimation.name}", 4.1, false, false, false, false, SYNC_ALL);

${translate({
  id: "animations.code.forActors",
  message: "// For actors",
  description: "Comment in animation usage example for actor animations",
})}
ApplyActorAnimation(actorid, "${currentAnimation.library}", "${currentAnimation.name}", 4.1, false, false, false, false, SYNC_ALL);`}
                      </code>
                    </pre>
                  </div>
                </>
              )}

              {selectedLibrary && !selectedAnimation && (
                  <p className={styles.hint}>
                    <Translate id="animations.selectAnimationPrompt" description="Prompt to select animation">
                      Select an animation from the dropdown above to see the preview.
                    </Translate>
                  </p>
              )}

              {!selectedLibrary && (
                  <p className={styles.hint}>
                    <Translate id="animations.browsePrompt" description="Browse animations prompt">
                      Browse and preview all available animations.
                    </Translate>
                    <br />
                    <Translate id="animations.usedByFunctions" description="Used by functions note">
                      These are used by ApplyAnimation/ApplyActorAnimation functions.
                    </Translate>
                  </p>
              )}
            </div>
      </Page>
    </Layout>
  );
};

export default AnimationsPage;
