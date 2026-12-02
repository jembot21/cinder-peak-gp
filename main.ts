import * as disk from 'node:fs';
import * as paths from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError } from './vendor/makefun-game.ts';

const submissionCeilings = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function assembleSubmission(destination: string): void {
  disk.mkdirSync(destination, { recursive: true });
  for (const assetGroup of ['game', 'screenshots']) {
    const origin = fileURLToPath(new URL(`./${assetGroup}/`, import.meta.url));
    disk.cpSync(origin, paths.join(destination, assetGroup), {
      recursive: true,
      force: true,
    });
  }

  const dossierBytes = buildDossier(destination, submissionCeilings);
  disk.writeFileSync(paths.join(destination, 'dossier.json'), dossierBytes);
}

try {
  assembleSubmission(process.env.MAKEFUN_OUTPUT_DIR ?? '/output');
} catch (problem) {
  if (problem instanceof DossierError) {
    console.error(`Submission dossier refused: ${problem.message}`);
    process.exitCode = 1;
  } else {
    throw problem;
  }
}
