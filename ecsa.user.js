// ==UserScript==
// @name            ecsa
// @name:en         ecsa
// @name:ja         ecsa
// @name:ko         ecsa
// @namespace       https://greasyfork.org/en/scripts/476919-ecsa
// @version         1.34
// @description     强化 Clip Studio Assets 素材商店：智能排序、可选导航优化、本地素材笔记、不感兴趣标记、可拖动调整的笔记面板，以及 JSON 备份与恢复。
// @author          boni1921
// @match           https://assets.clip-studio.com/*/download-list
// @match           https://assets.clip-studio.com/*/starred*
// @match           https://assets.clip-studio.com/*
// @grant           GM_getValue
// @grant           GM_setValue
// @grant           GM_addStyle
// @grant           GM_download
// @grant           GM_setClipboard
// @grant           GM_info
// @license         GPL-3.0-only
// @icon            https://www.google.com/s2/favicons?sz=64&domain=clip-studio.com
// @description:zh  强化 Clip Studio Assets 素材商店：智能排序、可选导航优化、本地素材笔记、不感兴趣标记、可拖动调整的笔记面板，以及 JSON 备份与恢复。
// @description:en  Supercharge Clip Studio Assets: smart sorting, optional navigation tweaks, local asset notes, not-interested marks, draggable note panel, and JSON backup/restore.
// @description:ja  Clip Studio Assets 素材ストアを強化：スマートな並べ替え、任意のナビゲーション改善、ローカル素材メモ、興味なしマーク、ドラッグ・リサイズ可能なメモパネル、JSONバックアップと復元。
// @description:de  Clip Studio Assets verbessern: smarte Sortierung, optionale Navigation, lokale Notizen, „Nicht interessiert“, verschiebbares Notizfenster, JSON-Backup und Wiederherstellung.
// @description:es  Mejora Clip Studio Assets: ordenación inteligente, navegación opcional, notas locales, no me interesa, panel de notas movible y copia/restauración JSON.
// @description:fr  Améliore Clip Studio Assets : tri intelligent, navigation optionnelle, notes locales, pas intéressé, panneau de notes déplaçable, sauvegarde/restauration JSON.
// @description:ko  Clip Studio Assets 강화: 스마트 정렬, 선택적 탐색, 로컬 메모, 관심 없음, 이동·크기 조절 메모 패널, JSON 백업·복원.
// @updateURL       https://update.greasyfork.org/scripts/476919/updates.meta.js
// @downloadURL     https://update.greasyfork.org/scripts/476919/updates.user.js
// ==/UserScript==

(()=>{function Qe(e){let a=String(e||"").toLowerCase();return a.startsWith("zh")?"zh-CN":a.startsWith("de")?"de":a.startsWith("es")?"es":a.startsWith("fr")?"fr":a.startsWith("ja")?"ja":a.startsWith("ko")?"ko":a.startsWith("en")?"en":null}var r={messages:{en:{settingsTitle:"Script Settings",close:"Close",settingsButton:"ECSA Settings",openLinks:"Double-click the asset cover to open the asset link in a new tab",useSystemFont:"Use system font",enableAssetNotes:"Enable asset notes and not-interested marks",confirmBeforeDeleteNote:"Confirm before deleting a note",sortCategory:"Sort by Category",sortDefault:"Sort in Default Order",pricePurchaseFilter:"Filter",filterTypeSection:"Type",filterPriceSection:"Price",filterPurchaseSection:"Owned",filterFree:"Free",filterClippy:"Clippy",filterGold:"Gold",filterPurchased:"Acquired",filterNotPurchased:"Unacquired",filterHasNotes:"Only show assets with notes",filterNotesDropdown:"Notes / tag filter",filterAllAssets:"Show all assets",filterTagSection:"Tags",tagInputPlaceholder:"Add a tag…",tagEdit:"Edit",tagAddHint:"Add tag",tagCreate:"Create “{tag}”",tagRemove:"Remove tag “{tag}”",tagLimitReached:"A note can have at most {count} tags.",copiedTags:"Tags",assetNotes:"Asset notes",notesLocal:"Notes are saved locally in this userscript.",backupNow:"Back up now",importBackup:"Import backup",lastBackup:"Last backup: {date}",versionLabel:"Version",updatedLabel:"Updated on this browser",unavailable:"Unavailable",changelog:"Changelog",hideChangelog:"Hide changelog",changelogUnreleased:"Unreleased",changelogV125Filters:"Support filtering by asset type, price, and purchase status.",changelogV126NotesFilter:"Filter download and starred lists to assets with notes.",changelogV127ListNotes:"Open the note panel from the pencil icon on download and starred lists.",changelogV128DetailNoteButton:"Restore the note and not-interested buttons on asset detail pages after the site layout change.",changelogAutoUpdate:"Automated release: synced the latest changes.",changelogV120Notes:"Add notes to assets.",changelogV120NotInterested:"Quick action to mark an asset as not interested when you have tried it and it is not a fit.",changelogV120Panel:"Resize and reposition the note panel.",changelogV120Backup:"Back up and restore notes.",changelogV122HeaderDrag:"Drag the note panel from the full header area.",changelogV122Backup:"Show last backup time in settings.",changelogV122Settings:"Settings layout improvements and optional delete confirmation.",changelogInitialRelease:"Initial release.",preparingBackup:"Preparing backup…",backupCompleted:"Backup completed: {filename}",backupFailed:"Backup failed. Please try again.",backupTimedOut:"Backup timed out. Please try again.",malformedBackup:"Unsupported or malformed backup format",invalidExportDate:"Invalid export date",invalidNoteRecord:"Invalid note record",invalidAssetId:"Invalid asset ID",duplicateAssetId:"Duplicate asset ID: {id}",invalidNoteText:"Invalid note text for asset {id}",invalidCreationDate:"Invalid creation date for asset {id}",invalidUpdateDate:"Invalid update date for asset {id}",importConfirm:"Import {count} notes? Notes with matching asset IDs will be replaced.",importCancelled:"Import cancelled.",importCompleted:"Imported {count} notes.",importFailed:"Import failed: {error}",noteTitle:"Asset note",resizePanel:"Resize note panel",copyNote:"Copy asset URL and note",assetId:"Asset ID: {id}",notePlaceholder:"Write notes about this asset…",delete:"Delete",save:"Save",savedLocally:"Saved locally",copied:"Copied to clipboard",copyFailed:"Copy failed: {error}",clipboardUnavailable:"Clipboard access is unavailable",saving:"Saving…",saveFailed:"Save failed: {error}",exitWithoutSaving:"Exit without saving?",deleteConfirm:"Delete this asset note?",deleteFailed:"Delete failed: {error}",addNote:"Add Notes",editNote:"Edit asset note",markReviewed:"Mark as not interested",markNotReviewed:"Clear not interested",reviewed:"Not interested",copiedAssetUrl:"Asset URL",copiedNotes:"Notes"},de:{settingsTitle:"Skript-Einstellungen",close:"Schließen",settingsButton:"ECSA-Einstellungen",openLinks:"Doppelklicken Sie auf das Asset-Cover, um den Asset-Link in einem neuen Tab zu öffnen",useSystemFont:"Systemschriftart verwenden",enableAssetNotes:"Asset-Notizen und „Nicht interessiert“-Markierungen aktivieren",confirmBeforeDeleteNote:"Vor dem Löschen einer Notiz bestätigen",sortCategory:"Nach Kategorie sortieren",sortDefault:"In Standardreihenfolge sortieren",pricePurchaseFilter:"Filter",filterTypeSection:"Typ",filterPriceSection:"Preis",filterPurchaseSection:"Besitz",filterFree:"Kostenlos",filterClippy:"Clippy",filterGold:"Gold",filterPurchased:"Erhalten",filterNotPurchased:"Fehlgeschlagen",filterHasNotes:"Nur Assets mit Notizen anzeigen",filterNotesDropdown:"Notizen / Tag-Filter",filterAllAssets:"Alle anzeigen",filterTagSection:"Tags",tagInputPlaceholder:"Tag hinzufügen…",tagEdit:"Bearbeiten",tagAddHint:"Tag hinzufügen",tagCreate:"„{tag}“ erstellen",tagRemove:"Tag „{tag}“ entfernen",tagLimitReached:"Eine Notiz kann höchstens {count} Tags haben.",copiedTags:"Tags",assetNotes:"Asset-Notizen",notesLocal:"Notizen werden lokal in diesem Benutzerskript gespeichert.",backupNow:"Jetzt sichern",importBackup:"Sicherung importieren",lastBackup:"Letzte Sicherung: {date}",versionLabel:"Version",updatedLabel:"In diesem Browser aktualisiert",unavailable:"Nicht verfügbar",changelog:"Änderungsprotokoll",hideChangelog:"Änderungsprotokoll ausblenden",changelogUnreleased:"Unveröffentlicht",changelogV125Filters:"Filterung nach Asset-Typ, Preis und Besitzstatus.",changelogV126NotesFilter:"Download- und Favoritenliste auf Assets mit Notizen filtern.",changelogV127ListNotes:"Notizfenster über das Stiftsymbol in Download- und Favoritenlisten öffnen.",changelogV128DetailNoteButton:"Notiz- und „Nicht interessiert“-Buttons auf Asset-Detailseiten nach dem Layout-Update der Website wiederherstellen.",changelogAutoUpdate:"Automatisches Release: letzte Änderungen synchronisiert.",changelogV120Notes:"Notizen zu Assets hinzufügen.",changelogV120NotInterested:"Schnellaktion, um ein Asset als nicht interessiert zu markieren, wenn es nach dem Ausprobieren nicht passt.",changelogV120Panel:"Notizfenster in der Größe ändern und neu positionieren.",changelogV120Backup:"Notizen sichern und wiederherstellen.",changelogV122HeaderDrag:"Notizfenster am gesamten Kopfbereich ziehen.",changelogV122Backup:"Zeit der letzten Sicherung in den Einstellungen anzeigen.",changelogV122Settings:"Verbessertes Einstellungslayout; optionale Löschbestätigung.",changelogInitialRelease:"Erste Veröffentlichung.",preparingBackup:"Sicherung wird vorbereitet…",backupCompleted:"Sicherung abgeschlossen: {filename}",backupFailed:"Sicherung fehlgeschlagen. Bitte erneut versuchen.",backupTimedOut:"Zeitüberschreitung bei der Sicherung. Bitte erneut versuchen.",malformedBackup:"Nicht unterstütztes oder fehlerhaftes Sicherungsformat",invalidExportDate:"Ungültiges Exportdatum",invalidNoteRecord:"Ungültiger Notizeintrag",invalidAssetId:"Ungültige Asset-ID",duplicateAssetId:"Doppelte Asset-ID: {id}",invalidNoteText:"Ungültiger Notiztext für Asset {id}",invalidCreationDate:"Ungültiges Erstellungsdatum für Asset {id}",invalidUpdateDate:"Ungültiges Aktualisierungsdatum für Asset {id}",importConfirm:"{count} Notizen importieren? Notizen mit übereinstimmenden Asset-IDs werden ersetzt.",importCancelled:"Import abgebrochen.",importCompleted:"{count} Notizen importiert.",importFailed:"Import fehlgeschlagen: {error}",noteTitle:"Asset-Notiz",resizePanel:"Notizfenster vergrößern",copyNote:"Asset-URL und Notiz kopieren",assetId:"Asset-ID: {id}",notePlaceholder:"Notizen zu diesem Asset schreiben…",delete:"Löschen",save:"Speichern",savedLocally:"Lokal gespeichert",copied:"In die Zwischenablage kopiert",copyFailed:"Kopieren fehlgeschlagen: {error}",clipboardUnavailable:"Zugriff auf die Zwischenablage ist nicht verfügbar",saving:"Wird gespeichert…",saveFailed:"Speichern fehlgeschlagen: {error}",exitWithoutSaving:"Ohne Speichern beenden?",deleteConfirm:"Diese Asset-Notiz löschen?",deleteFailed:"Löschen fehlgeschlagen: {error}",addNote:"Notizen hinzufügen",editNote:"Asset-Notiz bearbeiten",markReviewed:"Als nicht interessiert markieren",markNotReviewed:"„Nicht interessiert“ entfernen",reviewed:"Nicht interessiert",copiedAssetUrl:"Asset-URL",copiedNotes:"Notizen"},es:{settingsTitle:"Configuración del script",close:"Cerrar",settingsButton:"Configuración de ECSA",openLinks:"Haz doble clic en la portada del recurso para abrir su enlace en una pestaña nueva",useSystemFont:"Usar la fuente del sistema",enableAssetNotes:"Activar notas del recurso y marcas de no me interesa",confirmBeforeDeleteNote:"Confirmar antes de eliminar una nota",sortCategory:"Ordenar por categoría",sortDefault:"Ordenar en el orden predeterminado",pricePurchaseFilter:"Filtrar",filterTypeSection:"Tipo",filterPriceSection:"Precio",filterPurchaseSection:"Adquisición",filterFree:"Gratis",filterClippy:"Clippy",filterGold:"Gold",filterPurchased:"Adquirido",filterNotPurchased:"No adquirido",filterHasNotes:"Mostrar solo recursos con notas",filterNotesDropdown:"Filtro de notas/etiquetas",filterAllAssets:"Mostrar todo",filterTagSection:"Etiquetas",tagInputPlaceholder:"Añadir una etiqueta…",tagEdit:"Editar",tagAddHint:"Añadir etiqueta",tagCreate:"Crear «{tag}»",tagRemove:"Eliminar etiqueta «{tag}»",tagLimitReached:"Una nota puede tener como máximo {count} etiquetas.",copiedTags:"Etiquetas",assetNotes:"Notas del recurso",notesLocal:"Las notas se guardan localmente en este script de usuario.",backupNow:"Crear copia ahora",importBackup:"Importar copia",lastBackup:"Última copia: {date}",versionLabel:"Versión",updatedLabel:"Actualizado en este navegador",unavailable:"No disponible",changelog:"Registro de cambios",hideChangelog:"Ocultar registro de cambios",changelogUnreleased:"Sin publicar",changelogV125Filters:"Filtrar por tipo de recurso, precio y estado de adquisición.",changelogV126NotesFilter:"Filtrar las listas de descargas y favoritos para mostrar solo recursos con notas.",changelogV127ListNotes:"Abrir el panel de notas desde el icono de lápiz en las listas de descargas y favoritos.",changelogV128DetailNoteButton:"Restaurar los botones de nota y «no me interesa» en las páginas de detalle de recursos tras el cambio de diseño del sitio.",changelogAutoUpdate:"Lanzamiento automático: últimos cambios sincronizados.",changelogV120Notes:"Añadir notas a los recursos.",changelogV120NotInterested:"Acción rápida para marcar un recurso como no me interesa cuando lo has probado y no encaja.",changelogV120Panel:"Cambiar el tamaño y la posición del panel de notas.",changelogV120Backup:"Copiar de seguridad y restaurar notas.",changelogV122HeaderDrag:"Arrastrar el panel de notas desde toda la cabecera.",changelogV122Backup:"Mostrar la hora de la última copia en los ajustes.",changelogV122Settings:"Mejoras del panel de ajustes; confirmación opcional al eliminar.",changelogInitialRelease:"Versión inicial.",preparingBackup:"Preparando copia de seguridad…",backupCompleted:"Copia de seguridad completada: {filename}",backupFailed:"Error al crear la copia. Inténtalo de nuevo.",backupTimedOut:"La copia agotó el tiempo de espera. Inténtalo de nuevo.",malformedBackup:"Formato de copia no compatible o incorrecto",invalidExportDate:"Fecha de exportación no válida",invalidNoteRecord:"Registro de nota no válido",invalidAssetId:"ID de recurso no válido",duplicateAssetId:"ID de recurso duplicado: {id}",invalidNoteText:"Texto de nota no válido para el recurso {id}",invalidCreationDate:"Fecha de creación no válida para el recurso {id}",invalidUpdateDate:"Fecha de actualización no válida para el recurso {id}",importConfirm:"¿Importar {count} notas? Se reemplazarán las notas con el mismo ID de recurso.",importCancelled:"Importación cancelada.",importCompleted:"Se importaron {count} notas.",importFailed:"Error de importación: {error}",noteTitle:"Nota del recurso",resizePanel:"Redimensionar panel de notas",copyNote:"Copiar URL y nota del recurso",assetId:"ID del recurso: {id}",notePlaceholder:"Escribe notas sobre este recurso…",delete:"Eliminar",save:"Guardar",savedLocally:"Guardado localmente",copied:"Copiado al portapapeles",copyFailed:"Error al copiar: {error}",clipboardUnavailable:"El acceso al portapapeles no está disponible",saving:"Guardando…",saveFailed:"Error al guardar: {error}",exitWithoutSaving:"¿Salir sin guardar?",deleteConfirm:"¿Eliminar esta nota del recurso?",deleteFailed:"Error al eliminar: {error}",addNote:"Añadir notas",editNote:"Editar nota del recurso",markReviewed:"Marcar como no me interesa",markNotReviewed:"Quitar no me interesa",reviewed:"No me interesa",copiedAssetUrl:"URL del recurso",copiedNotes:"Notas"},fr:{settingsTitle:"Paramètres du script",close:"Fermer",settingsButton:"Paramètres ECSA",openLinks:"Double-cliquez sur la couverture de la ressource pour ouvrir son lien dans un nouvel onglet",useSystemFont:"Utiliser la police système",enableAssetNotes:"Activer les notes de ressource et les marques « pas intéressé »",confirmBeforeDeleteNote:"Confirmer avant de supprimer une note",sortCategory:"Trier par catégorie",sortDefault:"Trier dans l’ordre par défaut",pricePurchaseFilter:"Filtrer",filterTypeSection:"Type",filterPriceSection:"Prix",filterPurchaseSection:"Possession",filterFree:"Gratuit",filterClippy:"Clippy",filterGold:"Gold",filterPurchased:"Acheté/Aquis",filterNotPurchased:"Non acheté/Non aquis",filterHasNotes:"Afficher uniquement les ressources avec des notes",filterNotesDropdown:"Filtre notes / étiquettes",filterAllAssets:"Tout afficher",filterTagSection:"Étiquettes",tagInputPlaceholder:"Ajouter une étiquette…",tagEdit:"Modifier",tagAddHint:"Ajouter une étiquette",tagCreate:"Créer « {tag} »",tagRemove:"Supprimer l’étiquette « {tag} »",tagLimitReached:"Une note peut contenir au maximum {count} étiquettes.",copiedTags:"Étiquettes",assetNotes:"Notes de la ressource",notesLocal:"Les notes sont enregistrées localement dans ce script utilisateur.",backupNow:"Sauvegarder maintenant",importBackup:"Importer une sauvegarde",lastBackup:"Dernière sauvegarde : {date}",versionLabel:"Version",updatedLabel:"Mis à jour dans ce navigateur",unavailable:"Indisponible",changelog:"Journal des modifications",hideChangelog:"Masquer le journal",changelogUnreleased:"Non publié",changelogV125Filters:"Filtrer par type de ressource, prix et statut d’acquisition.",changelogV126NotesFilter:"Filtrer les listes de téléchargements et de favoris pour n’afficher que les ressources avec des notes.",changelogV127ListNotes:"Ouvrir le panneau de notes depuis l’icône crayon dans les listes de téléchargements et de favoris.",changelogV128DetailNoteButton:"Rétablir les boutons de note et « pas intéressé » sur les pages de détail des ressources après la modification de la mise en page du site.",changelogAutoUpdate:"Version automatique : dernières modifications synchronisées.",changelogV120Notes:"Ajouter des notes aux ressources.",changelogV120NotInterested:"Action rapide pour marquer une ressource comme pas intéressée lorsqu’elle ne convient pas après l’avoir essayée.",changelogV120Panel:"Redimensionner et repositionner le panneau de notes.",changelogV120Backup:"Sauvegarder et restaurer les notes.",changelogV122HeaderDrag:"Faire glisser le panneau de notes depuis toute la zone d’en-tête.",changelogV122Backup:"Afficher l’heure de la dernière sauvegarde dans les réglages.",changelogV122Settings:"Mise en page des réglages améliorée ; confirmation de suppression optionnelle.",changelogInitialRelease:"Version initiale.",preparingBackup:"Préparation de la sauvegarde…",backupCompleted:"Sauvegarde terminée : {filename}",backupFailed:"Échec de la sauvegarde. Réessayez.",backupTimedOut:"Délai de sauvegarde dépassé. Réessayez.",malformedBackup:"Format de sauvegarde non pris en charge ou incorrect",invalidExportDate:"Date d’exportation non valide",invalidNoteRecord:"Entrée de note non valide",invalidAssetId:"ID de ressource non valide",duplicateAssetId:"ID de ressource en double : {id}",invalidNoteText:"Texte de note non valide pour la ressource {id}",invalidCreationDate:"Date de création non valide pour la ressource {id}",invalidUpdateDate:"Date de mise à jour non valide pour la ressource {id}",importConfirm:"Importer {count} notes ? Les notes ayant le même ID de ressource seront remplacées.",importCancelled:"Importation annulée.",importCompleted:"{count} notes importées.",importFailed:"Échec de l’importation : {error}",noteTitle:"Note de la ressource",resizePanel:"Redimensionner le panneau de notes",copyNote:"Copier l’URL et la note de la ressource",assetId:"ID de la ressource : {id}",notePlaceholder:"Écrivez des notes sur cette ressource…",delete:"Supprimer",save:"Enregistrer",savedLocally:"Enregistré localement",copied:"Copié dans le presse-papiers",copyFailed:"Échec de la copie : {error}",clipboardUnavailable:"L’accès au presse-papiers est indisponible",saving:"Enregistrement…",saveFailed:"Échec de l’enregistrement : {error}",exitWithoutSaving:"Quitter sans enregistrer ?",deleteConfirm:"Supprimer cette note de ressource ?",deleteFailed:"Échec de la suppression : {error}",addNote:"Ajouter des notes",editNote:"Modifier la note de la ressource",markReviewed:"Marquer comme pas intéressé",markNotReviewed:"Retirer « pas intéressé »",reviewed:"Pas intéressé",copiedAssetUrl:"URL de la ressource",copiedNotes:"Notes"},ja:{settingsTitle:"スクリプト設定",close:"閉じる",settingsButton:"ECSA設定",openLinks:"素材のカバーをダブルクリックすると、新しいタブで素材リンクを開きます",useSystemFont:"システムフォントを使用",enableAssetNotes:"素材メモと「興味なし」マークを有効にする",confirmBeforeDeleteNote:"メモを削除する前に確認する",sortCategory:"素材タイプ別に並べ替え",sortDefault:"デフォルトの順序に戻す",pricePurchaseFilter:"絞り込み",filterTypeSection:"種類",filterPriceSection:"価格",filterPurchaseSection:"購入/取得",filterFree:"無料",filterClippy:"Clippy",filterGold:"Gold",filterPurchased:"購入/取得済",filterNotPurchased:"未購入/取得",filterHasNotes:"メモがある素材のみ表示",filterNotesDropdown:"メモ／タグで絞り込み",filterAllAssets:"すべて表示",filterTagSection:"タグ",tagInputPlaceholder:"タグを追加…",tagEdit:"編集",tagAddHint:"タグを追加",tagCreate:"「{tag}」を作成",tagRemove:"タグ「{tag}」を削除",tagLimitReached:"メモに登録できるタグは最大{count}個です。",copiedTags:"タグ",assetNotes:"素材メモ",notesLocal:"メモはこのユーザースクリプト内にローカル保存されます。",backupNow:"今すぐバックアップ",importBackup:"バックアップをインポート",lastBackup:"最終バックアップ：{date}",versionLabel:"バージョン",updatedLabel:"このブラウザーでの更新日時",unavailable:"利用できません",changelog:"変更履歴",hideChangelog:"変更履歴を閉じる",changelogUnreleased:"未リリース",changelogV125Filters:"素材の種類・価格・購入/取得状態で絞り込み可能。",changelogV126NotesFilter:"ダウンロード／お気に入り一覧をメモ付き素材だけに絞り込み。",changelogV127ListNotes:"ダウンロード／お気に入り一覧の鉛筆アイコンからメモパネルを開く。",changelogV128DetailNoteButton:"サイトのレイアウト変更に伴い、素材詳細ページのメモ・興味なしボタンを復元。",changelogAutoUpdate:"自動リリース：最新の変更を同期。",changelogV120Notes:"素材にメモを追加。",changelogV120NotInterested:"試して合わない素材を「興味なし」とすばやくマークする操作。",changelogV120Panel:"メモパネルのサイズ変更と位置の調整。",changelogV120Backup:"メモのバックアップと復元。",changelogV122HeaderDrag:"メモパネルをヘッダー全体からドラッグできるように改善。",changelogV122Backup:"設定に最終バックアップ日時を表示。",changelogV122Settings:"設定パネルのレイアウト改善。削除前の確認を任意に設定可能。",changelogInitialRelease:"初回リリース。",preparingBackup:"バックアップを準備しています…",backupCompleted:"バックアップが完了しました：{filename}",backupFailed:"バックアップに失敗しました。もう一度お試しください。",backupTimedOut:"バックアップがタイムアウトしました。もう一度お試しください。",malformedBackup:"未対応または不正なバックアップ形式です",invalidExportDate:"エクスポート日時が無効です",invalidNoteRecord:"メモのデータが無効です",invalidAssetId:"素材IDが無効です",duplicateAssetId:"素材IDが重複しています：{id}",invalidNoteText:"素材 {id} のメモ本文が無効です",invalidCreationDate:"素材 {id} の作成日時が無効です",invalidUpdateDate:"素材 {id} の更新日時が無効です",importConfirm:"{count}件のメモをインポートしますか？同じ素材IDのメモは置き換えられます。",importCancelled:"インポートをキャンセルしました。",importCompleted:"{count}件のメモをインポートしました。",importFailed:"インポートに失敗しました：{error}",noteTitle:"素材メモ",resizePanel:"メモパネルのサイズを変更",copyNote:"素材URLとメモをコピー",assetId:"素材ID：{id}",notePlaceholder:"この素材についてメモを書く…",delete:"削除",save:"保存",savedLocally:"ローカルに保存しました",copied:"クリップボードにコピーしました",copyFailed:"コピーに失敗しました：{error}",clipboardUnavailable:"クリップボードを利用できません",saving:"保存中…",saveFailed:"保存に失敗しました：{error}",exitWithoutSaving:"保存せずに終了しますか？",deleteConfirm:"この素材メモを削除しますか？",deleteFailed:"削除に失敗しました：{error}",addNote:"メモを追加",editNote:"素材メモを編集",markReviewed:"興味なしにする",markNotReviewed:"興味なしを解除",reviewed:"興味なし",copiedAssetUrl:"素材URL",copiedNotes:"メモ"},ko:{settingsTitle:"스크립트 설정",close:"닫기",settingsButton:"ECSA 설정",openLinks:"에셋 표지를 두 번 클릭하면 새 탭에서 에셋 링크를 엽니다",useSystemFont:"시스템 글꼴 사용",enableAssetNotes:"에셋 메모와 관심 없음 표시 사용",confirmBeforeDeleteNote:"메모 삭제 전 확인",sortCategory:"카테고리별 정렬",sortDefault:"기본 순서로 정렬",pricePurchaseFilter:"필터",filterTypeSection:"종류",filterPriceSection:"가격",filterPurchaseSection:"구매/취득",filterFree:"무료",filterClippy:"Clippy",filterGold:"Gold",filterPurchased:"구입/취득 완료",filterNotPurchased:"미구입/취득",filterHasNotes:"메모가 있는 에셋만 표시",filterNotesDropdown:"메모 / 태그 필터",filterAllAssets:"모두 표시",filterTagSection:"태그",tagInputPlaceholder:"태그 추가…",tagEdit:"편집",tagAddHint:"태그 추가",tagCreate:"«{tag}» 만들기",tagRemove:"태그 «{tag}» 제거",tagLimitReached:"메모에는 태그를 최대 {count}개까지 등록할 수 있습니다.",copiedTags:"태그",assetNotes:"에셋 메모",notesLocal:"메모는 이 유저스크립트에 로컬로 저장됩니다.",backupNow:"지금 백업",importBackup:"백업 가져오기",lastBackup:"마지막 백업: {date}",versionLabel:"버전",updatedLabel:"이 브라우저에서 업데이트됨",unavailable:"사용할 수 없음",changelog:"변경 기록",hideChangelog:"변경 기록 숨기기",changelogUnreleased:"출시 예정",changelogV125Filters:"에셋 종류/가격/구매 여부로 필터링 지원.",changelogV126NotesFilter:"다운로드 및 즐겨찾기 목록에서 메모가 있는 에셋만 표시.",changelogV127ListNotes:"다운로드 및 즐겨찾기 목록의 연필 아이콘으로 메모 패널 열기.",changelogV128DetailNoteButton:"사이트 레이아웃 변경 후 에셋 상세 페이지의 메모 및 관심 없음 버튼 복원.",changelogAutoUpdate:"자동 릴리스: 최근 변경 사항 동기화.",changelogV120Notes:"에셋에 메모 추가.",changelogV120NotInterested:"사용해 보았는데 맞지 않을 때 에셋을 관심 없음으로 빠르게 표시.",changelogV120Panel:"메모 패널 크기 조절 및 위치 변경.",changelogV120Backup:"메모 백업 및 복원.",changelogV122HeaderDrag:"메모 패널을 헤더 전체 영역에서 끌어 이동.",changelogV122Backup:"설정에 마지막 백업 시간 표시.",changelogV122Settings:"설정 패널 레이아웃 개선. 메모 삭제 전 확인 선택 가능.",changelogInitialRelease:"최초 릴리스.",preparingBackup:"백업 준비 중…",backupCompleted:"백업 완료: {filename}",backupFailed:"백업에 실패했습니다. 다시 시도하세요.",backupTimedOut:"백업 시간이 초과되었습니다. 다시 시도하세요.",malformedBackup:"지원되지 않거나 잘못된 백업 형식",invalidExportDate:"내보내기 날짜가 잘못되었습니다",invalidNoteRecord:"메모 레코드가 잘못되었습니다",invalidAssetId:"에셋 ID가 잘못되었습니다",duplicateAssetId:"중복된 에셋 ID: {id}",invalidNoteText:"에셋 {id}의 메모 내용이 잘못되었습니다",invalidCreationDate:"에셋 {id}의 생성 날짜가 잘못되었습니다",invalidUpdateDate:"에셋 {id}의 업데이트 날짜가 잘못되었습니다",importConfirm:"메모 {count}개를 가져오시겠습니까? 같은 에셋 ID의 메모는 교체됩니다.",importCancelled:"가져오기가 취소되었습니다.",importCompleted:"메모 {count}개를 가져왔습니다.",importFailed:"가져오기 실패: {error}",noteTitle:"에셋 메모",resizePanel:"메모 패널 크기 조절",copyNote:"에셋 URL과 메모 복사",assetId:"에셋 ID: {id}",notePlaceholder:"이 에셋에 대한 메모를 작성하세요…",delete:"삭제",save:"저장",savedLocally:"로컬에 저장됨",copied:"클립보드에 복사됨",copyFailed:"복사 실패: {error}",clipboardUnavailable:"클립보드에 접근할 수 없습니다",saving:"저장 중…",saveFailed:"저장 실패: {error}",exitWithoutSaving:"저장하지 않고 종료하시겠습니까?",deleteConfirm:"이 에셋 메모를 삭제하시겠습니까?",deleteFailed:"삭제 실패: {error}",addNote:"메모 추가",editNote:"에셋 메모 편집",markReviewed:"관심 없음으로 표시",markNotReviewed:"관심 없음 해제",reviewed:"관심 없음",copiedAssetUrl:"에셋 URL",copiedNotes:"메모"},"zh-CN":{settingsTitle:"脚本设置",close:"关闭",settingsButton:"ECSA 设置",openLinks:"双击素材封面时，在新标签页中打开素材链接",useSystemFont:"使用系统字体",enableAssetNotes:"启用素材笔记和不感兴趣标记",confirmBeforeDeleteNote:"删除笔记前确认",sortCategory:"按素材类型排序",sortDefault:"按默认顺序排序",pricePurchaseFilter:"筛选",filterTypeSection:"种类",filterPriceSection:"价格",filterPurchaseSection:"购入状态",filterFree:"免费",filterClippy:"Clippy",filterGold:"Gold",filterPurchased:"已购买／取得",filterNotPurchased:"未购买／取得",filterHasNotes:"只显示有笔记的素材",filterNotesDropdown:"笔记 / 标签筛选",filterAllAssets:"显示全部",filterTagSection:"标签",tagInputPlaceholder:"添加标签…",tagEdit:"编辑",tagAddHint:"添加标签",tagCreate:"创建「{tag}」",tagRemove:"移除标签「{tag}」",tagLimitReached:"每条笔记最多 {count} 个标签。",copiedTags:"标签",assetNotes:"素材笔记",notesLocal:"笔记保存在此用户脚本的本地存储中。",backupNow:"立即备份",importBackup:"导入备份",lastBackup:"上次备份：{date}",versionLabel:"版本",updatedLabel:"在此浏览器中的更新时间",unavailable:"不可用",changelog:"更新日志",hideChangelog:"收起更新日志",changelogUnreleased:"尚未发布",changelogV125Filters:"支持按素材种类/价格/是否购入筛选。",changelogV126NotesFilter:"可在下载列表和收藏列表中只显示有笔记的素材。",changelogV127ListNotes:"可在下载列表和收藏列表中点击铅笔图标打开笔记面板。",changelogV128DetailNoteButton:"网站改版后，恢复素材详情页的笔记与「不感兴趣」按钮。",changelogAutoUpdate:"自动发布：同步最新改动。",changelogV120Notes:"为素材添加笔记。",changelogV120NotInterested:"快捷将素材标为不感兴趣（试用后觉得不合适时）。",changelogV120Panel:"调整笔记面板大小与位置。",changelogV120Backup:"备份与恢复笔记。",changelogV122HeaderDrag:"可从整个标题栏区域拖动笔记面板。",changelogV122Backup:"在设置中显示上次备份时间。",changelogV122Settings:"设置面板布局优化；可关闭删除笔记前的确认。",changelogInitialRelease:"首次发布。",preparingBackup:"正在准备备份…",backupCompleted:"备份完成：{filename}",backupFailed:"备份失败，请重试。",backupTimedOut:"备份超时，请重试。",malformedBackup:"不支持或格式错误的备份文件",invalidExportDate:"导出日期无效",invalidNoteRecord:"笔记记录无效",invalidAssetId:"素材 ID 无效",duplicateAssetId:"素材 ID 重复：{id}",invalidNoteText:"素材 {id} 的笔记内容无效",invalidCreationDate:"素材 {id} 的创建日期无效",invalidUpdateDate:"素材 {id} 的更新日期无效",importConfirm:"导入 {count} 条笔记？素材 ID 相同的笔记将被替换。",importCancelled:"已取消导入。",importCompleted:"已导入 {count} 条笔记。",importFailed:"导入失败：{error}",noteTitle:"素材笔记",resizePanel:"调整笔记面板大小",copyNote:"复制素材网址和笔记",assetId:"素材 ID：{id}",notePlaceholder:"写下关于此素材的笔记…",delete:"删除",save:"保存",savedLocally:"已保存到本地",copied:"已复制到剪贴板",copyFailed:"复制失败：{error}",clipboardUnavailable:"无法访问剪贴板",saving:"正在保存…",saveFailed:"保存失败：{error}",exitWithoutSaving:"不保存并退出？",deleteConfirm:"删除此素材笔记？",deleteFailed:"删除失败：{error}",addNote:"添加笔记",editNote:"编辑素材笔记",markReviewed:"标记为不感兴趣",markNotReviewed:"取消不感兴趣",reviewed:"不感兴趣",copiedAssetUrl:"素材网址",copiedNotes:"笔记"}},normalizeLocale(e){return Qe(e)},detectLocale(){let e=window.location.pathname.split("/")[1];return this.normalizeLocale(e)||this.normalizeLocale(document.documentElement.lang)||this.normalizeLocale(navigator.language)||"en"},init(){this.locale=this.detectLocale()},t(e,a={}){return(this.messages[this.locale]?.[e]??this.messages.en[e]??e).replace(/\{(\w+)\}/g,(t,o)=>Object.prototype.hasOwnProperty.call(a,o)?String(a[o]):t)},formatDate(e){let a=new Date(e);if(Number.isNaN(a.getTime()))return this.t("unavailable");try{return new Intl.DateTimeFormat(this.locale,{dateStyle:"medium",timeStyle:"short"}).format(a)}catch{return a.toLocaleString()}}};r.init();var xe={init(){let e=typeof GM_info<"u"?GM_info:null;this.version=e?.script?.version||null},getVersion(){return this.version||r.t("unavailable")}};xe.init();var Te=[{version:"1.34",date:"2026-12-18",items:["changelogAutoUpdate"]},{version:"1.33",date:"2026-12-18",items:["changelogAutoUpdate"]},{version:"1.32",date:"2026-12-18",items:["changelogAutoUpdate"]},{version:"1.31",date:"2026-12-18",items:["changelogAutoUpdate"]},{version:"1.30",date:"2026-12-18",items:["changelogAutoUpdate"]},{version:"1.29",date:"2026-12-18",items:["changelogAutoUpdate"]},{version:"1.28",date:"2026-11-19",items:["changelogV128DetailNoteButton"]},{version:"1.27",date:"2026-10-11",items:["changelogV127ListNotes"]},{version:"1.26",date:"2026-10-11",items:["changelogV126NotesFilter"]},{version:"1.25",date:"2026-09-22",items:["changelogV125Filters"]},{version:"1.22",date:"2026-08-08",items:["changelogV122HeaderDrag","changelogV122Backup","changelogV122Settings"]},{version:"1.20",date:"2026-08-07",items:["changelogV120Notes","changelogV120NotInterested","changelogV120Panel","changelogV120Backup"]},{version:"1.0",date:"2023-10-07",items:["changelogInitialRelease"]}];var q={settings:{openInNewTab:{type:"checkbox",label:"openLinks",default:!1},useSystemFont:{type:"checkbox",label:"useSystemFont",default:!1},enableAssetNotes:{type:"checkbox",label:"enableAssetNotes",default:!0},confirmBeforeDeleteNote:{type:"checkbox",label:"confirmBeforeDeleteNote",default:!0}},init(){this.loadSettings(),this.createPanel(),this.addStyles(),this.setupWrenchButton(),this.applySettings()},loadSettings(){this.values={};for(let[e,a]of Object.entries(this.settings))this.values[e]=GM_getValue(e,a.default)},saveSetting(e,a){GM_setValue(e,a),this.values[e]=a,this.applySettings()},applySettings(){this.values.useSystemFont?document.body.classList.add("ecsa-system-font"):document.body.classList.remove("ecsa-system-font"),document.body.classList.toggle("ecsa-notes-disabled",!this.values.enableAssetNotes),this.backupSection&&(this.backupSection.hidden=!this.values.enableAssetNotes),typeof document<"u"&&typeof document.dispatchEvent=="function"&&typeof CustomEvent=="function"&&document.dispatchEvent(new CustomEvent("ecsa:notes-setting-changed",{detail:{enabled:this.values.enableAssetNotes!==!1}}))},isNotesEnabled(){return this.values?.enableAssetNotes!==!1},isDeleteConfirmEnabled(){return this.values?.confirmBeforeDeleteNote!==!1},createPanel(){this.overlay=document.createElement("div"),this.overlay.className="ecsa-settings-overlay",this.panel=document.createElement("div"),this.panel.className="ecsa-settings-panel",this.panel.innerHTML=`
                <div class="ecsa-panel-header">
                    <h4>${r.t("settingsTitle")}</h4>
                    <button type="button" class="ecsa-close-btn close" aria-label="${r.t("close")}">
                        <span aria-hidden="true">×</span>
                    </button>
                </div>
                <div class="ecsa-panel-content">
                    ${Object.entries(this.settings).map(([i,t])=>`
                        <label class="setting-item">
                            <input type="${t.type}"
                                   data-key="${i}"
                                   ${this.values[i]?"checked":""}>
                            ${r.t(t.label)}
                        </label>
                    `).join("")}
                    <section class="ecsa-backup-settings"${this.values.enableAssetNotes?"":" hidden"}>
                        <h5>${r.t("assetNotes")}</h5>
                        <p>${r.t("notesLocal")}</p>
                        <div class="ecsa-backup-actions">
                            <button type="button" class="btn btn-primary ecsa-backup-export">
                                ${r.t("backupNow")}
                            </button>
                            <button type="button" class="btn btn-default ecsa-backup-import">
                                ${r.t("importBackup")}
                            </button>
                            <input class="ecsa-backup-file" type="file" accept="application/json,.json" hidden>
                        </div>
                        <p class="ecsa-backup-status" role="status" aria-live="polite" hidden></p>
                    </section>
                    <div class="ecsa-script-info">
                        <span>${r.t("versionLabel")}: ${xe.getVersion()}</span>
                        <button type="button" class="btn btn-link btn-xs ecsa-changelog-toggle" aria-expanded="false">
                            ${r.t("changelog")}
                        </button>
                    </div>
                    <section class="ecsa-changelog" hidden>
                        ${Te.map(i=>`
                            <article class="ecsa-changelog-release">
                                <h6>
                                    ${i.titleKey?r.t(i.titleKey):i.version}
                                    ${i.date?`<time datetime="${i.date}">${i.date}</time>`:""}
                                </h6>
                                <ul>
                                    ${i.items.map(t=>`<li>${r.t(t)}</li>`).join("")}
                                </ul>
                            </article>
                        `).join("")}
                    </section>
                </div>
            `,this.backupSection=this.panel.querySelector(".ecsa-backup-settings"),this.panel.querySelector(".ecsa-close-btn").addEventListener("click",()=>this.hidePanel()),this.overlay.addEventListener("click",()=>this.hidePanel());let e=this.panel.querySelector(".ecsa-changelog-toggle"),a=this.panel.querySelector(".ecsa-changelog");e.addEventListener("click",()=>{let i=e.getAttribute("aria-expanded")==="true";e.setAttribute("aria-expanded",String(!i)),e.textContent=r.t(i?"changelog":"hideChangelog"),a.hidden=i}),document.body.appendChild(this.overlay),document.body.appendChild(this.panel),this.panel.querySelectorAll("input[data-key]").forEach(i=>{i.addEventListener("change",t=>{let o=t.target.type==="checkbox"?t.target.checked:t.target.value;this.saveSetting(t.target.dataset.key,o)})})},setupWrenchButton(){let e=document.createElement("a");e.className="btn btn-default header__star hidden-xs",e.innerHTML='<i class="fa fa-cog" aria-hidden="true"></i>',e.title=r.t("settingsButton");let a=document.querySelector(".header__star");a&&(a.insertAdjacentElement("beforebegin",e),e.addEventListener("click",i=>{i.preventDefault(),this.togglePanel()}))},togglePanel(){this.panel.style.display=this.panel.style.display==="block"?"none":"block",this.overlay.style.display=this.panel.style.display},hidePanel(){this.panel.style.display="none",this.overlay.style.display="none"},addStyles(){GM_addStyle(`


                .translationButtonContainer {
                width: fit-content;
                }
                header .header__notification, header .header__star {
                    padding: 0px 4px;
                }

                /* Detail page: let long material titles wrap instead of truncating */
                #detail .materialInformation__title {
                    white-space: normal !important;
                    overflow: visible !important;
                    text-overflow: clip !important;
                    overflow-wrap: anywhere;
                    word-break: break-word;
                }

                .ecsa-toolbar-control,
                .ecsa-filter-dropdown {
                    display: inline-block;
                    margin-left: 8px;
                    vertical-align: middle;
                    position: relative;
                }

                .ecsa-notes-only-toggle {
                    display: inline-flex;
                    align-items: center;
                    gap: 6px;
                    margin-bottom: 0;
                    font-weight: normal;
                    white-space: nowrap;
                    cursor: pointer;
                }

                .ecsa-notes-only-toggle[hidden] {
                    display: none !important;
                }

                .ecsa-notes-only-toggle input {
                    margin: 0;
                }

                .ecsa-filter-dropdown {
                    min-width: 160px;
                }

                .ecsa-filter-button {
                    position: relative;
                    background-color: #fff;
                    width: 100%;
                    min-width: 160px;
                    text-align: left;
                    padding-right: 25px;
                    white-space: normal;
                }

                .ecsa-filter-button:hover {
                    background-color: #e6e6e6;
                }

                .ecsa-filter-button > .caret {
                    position: absolute;
                    top: 10px;
                    right: 10px;
                    margin: 0;
                }

                .ecsa-filter-menu {
                    min-width: 160px;
                    max-height: 320px;
                    overflow-y: auto;
                }

                .ecsa-multi-filter .ecsa-filter-menu,
                .ecsa-multi-filter-menu {
                    width: 100%;
                    min-width: 100% !important;
                    box-sizing: border-box;
                    padding-bottom: 6px;
                }

                .ecsa-multi-filter-menu .dropdown-header,
                .ecsa-multi-filter-header {
                    color: #333;
                }

                .ecsa-multi-filter-option {
                    display: flex !important;
                    align-items: center;
                    gap: 8px;
                    white-space: nowrap;
                    color: #333;
                }

                .ecsa-multi-filter-option input[type="checkbox"],
                .ecsa-multi-filter-option input[type="radio"] {
                    margin: 0;
                    flex-shrink: 0;
                }

                .ecsa-notes-filter[hidden] {
                    display: none !important;
                }

                .ecsa-notes-filter {
                    min-width: 0;
                }

                .ecsa-notes-filter .ecsa-filter-button {
                    width: auto;
                    min-width: 160px;
                }

                .ecsa-notes-filter-menu {
                    width: max-content;
                    min-width: 100% !important;
                    max-width: min(80vw, 420px);
                    box-sizing: border-box;
                    padding-bottom: 6px;
                }

                .ecsa-notes-filter-menu .ecsa-multi-filter-option {
                    white-space: normal;
                    overflow-wrap: anywhere;
                }

                .ecsa-filter-option-count {
                    margin-left: auto;
                    color: #888;
                    font-size: 11px;
                }

            
                /* System font styles */
                .ecsa-system-font {
                    font-family: system-ui, -apple-system, sans-serif !important;
                }

                /* Always use system font for settings panel */
                .ecsa-settings-panel {
                    font-family: system-ui, -apple-system, sans-serif !important;
                }
                .ecsa-close-btn.close {
                font-size: 30px;
                }

                .ecsa-settings-overlay {
                    position: fixed;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    background: rgba(0,0,0,0.5);
                    z-index: 9999;
                    display: none;
                }

                .ecsa-settings-panel {
                    position: fixed;
                    top: 50%;
                    left: 50%;
                    transform: translate(-50%, -50%);
                    background: white;
                    padding: 8px 16px;
                    border-radius: 8px;
                    box-shadow: 0 0 20px rgba(0,0,0,0.2);
                    z-index: 10000;
                    width: 80%;
                    max-width:500px;
                    max-height: calc(100vh - 40px);
                    overflow-y: auto;
                    box-sizing: border-box;
                    display: none;
                }

                .ecsa-panel-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    margin-bottom: 20px;
                    padding-bottom: 10px;
                    border-bottom: 1px solid #eee;
                }


                .setting-item {
                    display: block;
                    margin: 0;
                    padding: 0;
                    cursor: pointer;
                }

                .header__wrench {
                    margin-right: 10px;
                    color: #666;
                    padding: 6px 12px;
                    transition: opacity 0.2s;
                }

                .header__wrench:hover {
                    color: #333;
                    background-color: #e6e6e6;
                }

                body.ecsa-notes-disabled .ecsa-note-button-item,
                body.ecsa-notes-disabled .ecsa-review-button-item,
                body.ecsa-notes-disabled .ecsa-note-button-wrapper,
                body.ecsa-notes-disabled .ecsa-review-button-wrapper,
                body.ecsa-notes-disabled .ecsa-note-button,
                body.ecsa-notes-disabled .ecsa-review-button,
                body.ecsa-notes-disabled .ecsa-card-indicators,
                body.ecsa-notes-disabled .ecsa-notes-only-toggle,
                body.ecsa-notes-disabled .ecsa-note-overlay {
                    display: none !important;
                }

                .ecsa-note-button,
                .ecsa-review-button {
                    position: relative;
                }

                .ecsa-note-button .ecsa-note-icon,
                .ecsa-review-button .ecsa-review-icon {
                    display: inline-block;
                    width: 20px;
                    font-size: 18px;
                    line-height: 1;
                    text-align: center;
                }

                .ecsa-note-button:hover,
                .ecsa-note-button:focus {
                    outline: none;
                }

                .ecsa-note-button .ecsa-note-icon.is-active {
                    color: #0072b2;
                }

                .ecsa-review-button .ecsa-review-icon.is-active {
                    color: #e69f00;
                }

                .ecsa-note-button[data-note-tooltip]:hover::after,
                .ecsa-note-button[data-note-tooltip]:focus-visible::after,
                .ecsa-review-button[data-note-tooltip]:hover::after,
                .ecsa-review-button[data-note-tooltip]:focus-visible::after,
                .ecsa-card-indicator[data-note-tooltip]:hover::after,
                .ecsa-card-indicator[data-note-tooltip]:focus::after {
                    position: absolute;
                    top: calc(100% + 8px);
                    right: 0;
                    z-index: 10002;
                    width: max-content;
                    max-width: min(320px, calc(100vw - 32px));
                    padding: 8px 10px;
                    border-radius: 5px;
                    background: #333;
                    color: #fff;
                    content: attr(data-note-tooltip);
                    font-size: 13px;
                    font-weight: normal;
                    line-height: 1.4;
                    overflow-wrap: anywhere;
                    text-align: left;
                    white-space: pre-wrap;
                    pointer-events: none;
                }

                .materialCard__thumbmailBlock {
                    position: relative;
                }

                .ecsa-card-indicators {
                    position: absolute;
                    top: 6px;
                    left: 6px;
                    z-index: 5;
                    display: flex;
                    gap: 4px;
                    pointer-events: none;
                }

                .ecsa-card-indicator {
                    position: relative;
                    display: inline-flex;
                    width: 24px;
                    height: 24px;
                    padding: 0;
                    align-items: center;
                    justify-content: center;
                    border: 1px solid rgba(0, 0, 0, 0.12);
                    border-radius: 50%;
                    appearance: none;
                    background: rgba(255, 255, 255, 0.94);
                    color: inherit;
                    cursor: pointer;
                    font: inherit;
                    box-shadow: 0 1px 4px rgba(0, 0, 0, 0.2);
                    color: #0072b2;
                    font-size: 13px;
                    pointer-events: auto;
                }

                .ecsa-card-reviewed-indicator {
                    color: #e69f00;
                }

                .ecsa-card-indicator[data-note-tooltip]::after {
                    right: auto;
                    left: 0;
                }

                .ecsa-note-overlay {
                    position: fixed;
                    z-index: 10001;
                    display: none;
                    pointer-events: none;
                }

                .ecsa-note-overlay.is-open {
                    display: flex;
                    overflow: visible;
                }

                .ecsa-note-overlay.is-dragging,
                .ecsa-note-overlay.is-resizing {
                    user-select: none;
                }

                .ecsa-note-dialog {
                    position: relative;
                    display: flex;
                    flex: 1 1 auto;
                    flex-direction: column;
                    align-items: stretch;
                    width: 100%;
                    height: 100%;
                    min-width: 0;
                    min-height: 0;
                    margin: 0;
                    overflow: hidden;
                    padding: 0 18px 22px;
                    border-radius: 8px;
                    background: #fff;
                    box-shadow: 0 8px 30px rgba(0, 0, 0, 0.25);
                    box-sizing: border-box;
                    color: #333;
                    font-family: system-ui, -apple-system, sans-serif;
                    pointer-events: auto;
                }

                .ecsa-note-header {
                    display: flex;
                    flex-shrink: 0;
                    align-items: center;
                    justify-content: space-between;
                    box-sizing: border-box;
                    margin: 0 -18px 12px;
                    padding: 18px 18px 0;
                    cursor: move;
                    touch-action: none;
                }

                .ecsa-note-header button {
                    cursor: pointer;
                }

                .ecsa-note-resize-handle {
                    position: absolute;
                    right: 4px;
                    bottom: 4px;
                    width: 14px;
                    height: 14px;
                    cursor: nwse-resize;
                    opacity: 0.45;
                }

                .ecsa-note-resize-handle::before {
                    content: '';
                    position: absolute;
                    right: 2px;
                    bottom: 2px;
                    width: 10px;
                    height: 10px;
                    border-right: 2px solid #999;
                    border-bottom: 2px solid #999;
                }

                .ecsa-note-resize-handle:hover {
                    opacity: 0.85;
                }

                .ecsa-note-dialog h2 {
                    margin: 0;
                    font-size: 20px;
                }

                .ecsa-note-title-group {
                    display: flex;
                    align-items: center;
                    gap: 8px;
                }

                .ecsa-note-copy {
                    padding: 2px 7px;
                    border-radius: 4px;
                }

                .ecsa-note-close {
                    display: inline-flex;
                    width: 32px;
                    height: 32px;
                    padding: 0;
                    align-items: center;
                    justify-content: center;
                    border: 0;
                    border-radius: 50%;
                    background: transparent;
                    color: #777;
                    font-size: 28px;
                    line-height: 1;
                }

                .ecsa-note-context {
                    flex-shrink: 0;
                    margin: -6px 0 10px;
                    color: #777;
                    font-size: 12px;
                }

                .ecsa-note-textarea {
                    flex: 1 1 0;
                    width: 100%;
                    min-width: 0;
                    min-height: 0;
                    max-width: none;
                    margin: 0;
                    padding: 10px;
                    overflow: auto;
                    resize: none;
                    border: 1px solid #ccc;
                    border-radius: 4px;
                    box-sizing: border-box;
                    font: inherit;
                }

                .ecsa-note-dialog.ecsa-tag-editing {
                    overflow: visible;
                }

                .ecsa-note-tags {
                    position: relative;
                    flex-shrink: 0;
                    margin-top: 8px;
                }

                .ecsa-note-tag-display {
                    display: flex;
                    min-height: 34px;
                    align-items: center;
                    gap: 8px;
                }

                .ecsa-note-tag-display[hidden],
                .ecsa-note-tag-editor[hidden] {
                    display: none !important;
                }

                .ecsa-note-tag-display-chips {
                    display: flex;
                    flex: 1 1 auto;
                    flex-wrap: wrap;
                    min-width: 0;
                    gap: 6px;
                }

                .ecsa-note-tag-chip {
                    display: inline-flex;
                    max-width: 100%;
                    align-items: center;
                    gap: 4px;
                    padding: 4px 10px;
                    border: 1px solid #cfe3f0;
                    border-radius: 4px;
                    background: #f1f8fc;
                    color: #075985;
                    font-size: 14px;
                    line-height: 1.3;
                }

                .ecsa-note-tag-chip-label {
                    overflow: hidden;
                    max-width: 200px;
                    text-overflow: ellipsis;
                    white-space: nowrap;
                }

                .ecsa-note-tag-chip-editable {
                    padding: 3px 4px 3px 10px;
                    cursor: pointer;
                }

                .ecsa-note-tag-chip-editable:focus {
                    outline: 2px solid #0072b2;
                    outline-offset: 1px;
                }

                .ecsa-note-tag-chip-remove {
                    display: inline-flex;
                    width: 18px;
                    height: 18px;
                    padding: 0;
                    align-items: center;
                    justify-content: center;
                    border: 0;
                    border-radius: 50%;
                    background: transparent;
                    color: #075985;
                    cursor: pointer;
                    font-size: 15px;
                    line-height: 1;
                }

                .ecsa-note-tag-chip-remove:hover {
                    background: rgba(0, 114, 178, 0.12);
                }

                .ecsa-note-tag-edit-button {
                    display: inline-flex;
                    flex-shrink: 0;
                    align-items: center;
                    gap: 5px;
                    margin-left: auto;
                    padding: 5px 8px;
                    border: 1px solid transparent;
                    border-radius: 4px;
                    background: transparent;
                    color: #075985;
                    cursor: pointer;
                    font-size: 13px;
                }

                .ecsa-note-tag-edit-button:hover {
                    border-color: #cfe3f0;
                    background: #f1f8fc;
                }

                .ecsa-note-tag-editor {
                    position: relative;
                    display: flex;
                    flex-wrap: wrap;
                    min-height: 38px;
                    align-items: center;
                    gap: 6px;
                    padding: 5px 8px;
                    border: 1px solid #ccc;
                    border-radius: 6px;
                    box-sizing: border-box;
                }

                .ecsa-note-tag-editor:focus-within {
                    border-color: #0072b2;
                    box-shadow: 0 0 0 2px rgba(0, 114, 178, 0.15);
                }

                .ecsa-note-tag-editor-chips {
                    display: flex;
                    flex-wrap: wrap;
                    gap: 6px;
                }

                .ecsa-note-tag-input {
                    flex: 1 1 120px;
                    min-width: 100px;
                    padding: 2px 0;
                    border: 0;
                    outline: 0;
                    background: transparent;
                    font: inherit;
                    font-size: 14px;
                }

                .ecsa-note-tag-suggestions {
                    position: absolute;
                    right: 0;
                    top: calc(100% + 2px);
                    left: 0;
                    z-index: 10003;
                    max-height: 180px;
                    margin: 0;
                    padding: 4px 0;
                    overflow-y: auto;
                    list-style: none;
                    border: 1px solid #ddd;
                    border-radius: 4px;
                    background: #fff;
                    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
                }

                .ecsa-note-tag-suggestions[hidden] {
                    display: none !important;
                }

                .ecsa-note-tag-suggestion {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    gap: 8px;
                    padding: 6px 8px;
                    cursor: pointer;
                    font-size: 14px;
                }

                .ecsa-note-tag-suggestion:hover {
                    background: #f1f8fc;
                }

                .ecsa-note-tag-suggestion-count {
                    color: #888;
                    font-size: 12px;
                }

                .ecsa-note-actions {
                    display: flex;
                    flex-shrink: 0;
                    gap: 8px;
                    justify-content: flex-end;
                    margin-top: 12px;
                }

                .ecsa-note-delete {
                    margin-right: auto;
                }

                .ecsa-note-delete,
                .ecsa-note-save {
                    border-radius: 6px !important;
                }

                .ecsa-note-status {
                    flex-shrink: 0;
                    min-height: 20px;
                    margin: 6px 0 0;
                    color: #666;
                    font-size: 12px;
                }

                .ecsa-note-status.is-error,
                .ecsa-backup-status.is-error {
                    color: #a94442;
                }

                .ecsa-backup-settings {
                    margin-top: 16px;
                    padding-top: 12px;
                    border-top: 1px solid #eee;
                }

                .ecsa-backup-settings h5 {
                    margin: 0 0 6px;
                    font-weight: 600;
                }

                .ecsa-backup-settings p {
                    margin: 0 0 5px;
                    color: #666;
                    font-size: 13px;
                }

                .ecsa-backup-actions {
                    display: flex;
                    flex-wrap: wrap;
                    gap: 8px;
                }

                .ecsa-backup-file {
                    display: none !important;
                }

                .ecsa-backup-status[hidden] {
                    display: none !important;
                }

                .ecsa-backup-settings .ecsa-backup-status {
                    margin-top: 12px;
                    font-size: 12px;
                    color: #666;
                }

                .ecsa-script-info {
                    display: flex;
                    flex-wrap: wrap;
                    align-items: center;
                    gap: 4px 16px;
                    margin-top: 16px;
                    padding-top: 12px;
                    border-top: 1px solid #eee;
                    color: #777;
                    font-size: 12px;
                }

                .ecsa-changelog-toggle {
                    padding: 0;
                    font-size: 12px;
                }

                .ecsa-changelog[hidden] {
                    display: none !important;
                }

                .ecsa-changelog {
                    margin-top: 10px;
                    padding: 10px 12px;
                    border: 1px solid #e5e5e5;
                    border-radius: 6px;
                    background: #f8f9fa;
                    color: #444;
                    font-size: 12px;
                }

                .ecsa-changelog-release + .ecsa-changelog-release {
                    margin-top: 12px;
                    padding-top: 10px;
                    border-top: 1px solid #ddd;
                }

                .ecsa-changelog-release h6 {
                    margin: 0 0 6px;
                    font-size: 13px;
                    font-weight: 600;
                }

                .ecsa-changelog-release time {
                    margin-left: 6px;
                    color: #777;
                    font-weight: normal;
                }

                .ecsa-changelog-release ul {
                    margin: 0;
                    padding-left: 18px;
                }

                .ecsa-changelog-release li + li {
                    margin-top: 3px;
                }

                @media (max-width: 600px) {
                    .ecsa-note-dialog {
                        padding: 0 14px 14px;
                    }

                    .ecsa-note-header {
                        margin: 0 -14px 12px;
                        padding: 14px 14px 0;
                    }
                }
            `)}};function G(e){if(typeof e!="string")return"";let a=e.trim().replace(/\s+/g," ");return Array.from(a).slice(0,40).join("")}function B(e,a=20){if(!Array.isArray(e))return[];let i=new Set,t=[];for(let o of e){let l=G(o);if(!l)continue;let u=l.toLowerCase();if(!i.has(u)&&(i.add(u),t.push(l),t.length>=a))break}return t}function Ie(e){let a=new Map;for(let i of Array.isArray(e)?e:[]){let t=new Set;for(let o of B(i?.tags)){let l=o.toLowerCase();if(t.has(l))continue;t.add(l);let u=a.get(l);u?u.count+=1:a.set(l,{tag:o,count:1})}}return[...a.values()].sort((i,t)=>t.count-i.count||i.tag.localeCompare(t.tag))}function Pe(e,a){let i=new Set(B(a).map(t=>t.toLowerCase()));return i.size?B(e?.tags).some(t=>i.has(t.toLowerCase())):!0}function et(e){return B(e?.tags).length>0}function Be(e){return typeof e?.text=="string"&&e.text.trim().length>0||et(e)}var tt=3,g={storageKey:"ecsa.notes.v1",emptyStore(){return{schemaVersion:1,notes:{}}},normalizeId(e){let a=String(e||"");return/^\d+$/.test(a)?a.replace(/^0+(?=\d)/,""):null},load(){let e=GM_getValue(this.storageKey,this.emptyStore());return!e||e.schemaVersion!==1||!e.notes||typeof e.notes!="object"?this.emptyStore():this.sanitizeStore(e)},sanitizeNote(e){if(!e||typeof e!="object")return null;let a=this.normalizeId(e.id);if(!a)return null;let i=typeof e.text=="string"?e.text:"",t=B(e.tags),o=e.reviewed===!0;if(!i.trim()&&!t.length&&!o)return null;let l=new Date().toISOString();return{id:a,text:i,tags:t,reviewed:o,createdAt:typeof e.createdAt=="string"?e.createdAt:l,updatedAt:typeof e.updatedAt=="string"?e.updatedAt:l}},sanitizeStore(e){let a={};return Object.values(e.notes||{}).forEach(i=>{let t=this.sanitizeNote(i);t&&(a[t.id]=t)}),{schemaVersion:1,notes:a}},save(e){GM_setValue(this.storageKey,e),typeof document<"u"&&typeof document.dispatchEvent=="function"&&typeof CustomEvent=="function"&&document.dispatchEvent(new CustomEvent("ecsa:notes-changed"))},get(e){let a=this.normalizeId(e);return a&&this.load().notes[a]||null},set(e,a,i){let t=this.normalizeId(e);if(!t)throw new Error(r.t("invalidAssetId"));let o=this.load(),l=o.notes[t],u=new Date().toISOString(),y=typeof a=="string"?a:"",f=B(i===void 0?l?.tags||[]:i),N=l?.reviewed===!0;y.trim()||f.length||N?o.notes[t]={id:t,text:y,tags:f,reviewed:N,createdAt:l?.createdAt||u,updatedAt:u}:delete o.notes[t],this.save(o)},setReviewed(e,a){let i=this.normalizeId(e);if(!i)throw new Error(r.t("invalidAssetId"));let t=this.load(),o=t.notes[i],l=typeof o?.text=="string"?o.text:"",u=B(o?.tags),y=new Date().toISOString();a||l.trim()||u.length?t.notes[i]={id:i,text:l,tags:u,reviewed:a,createdAt:o?.createdAt||y,updatedAt:y}:delete t.notes[i],this.save(t)},migrateLegacy(e){let a=this.normalizeId(e);if(!a||this.get(a))return;let i=`ecsa.assetNote.${a}`,t=GM_getValue(i,"");typeof t=="string"&&t.trim()&&(this.set(a,t),GM_setValue(i,""))},all(){return Object.values(this.load().notes).sort((e,a)=>e.id.localeCompare(a.id))},import(e){let a=this.load();e.forEach(i=>{let t=this.sanitizeNote(i);t&&(a.notes[t.id]=t)}),this.save(a)},getCardAssetId(e){let a=e.querySelector('a[href*="/detail?id="]');if(!a)return null;try{return this.normalizeId(new URL(a.href,window.location.href).searchParams.get("id"))}catch{return null}},getTags(e){return B(this.get(e)?.tags)},allTags(){return Ie(this.all())},hasNote(e){return Be(this.get(e))},hasNoteText(e){return this.hasNote(e)}},Fe={init(){this.exportButton=document.querySelector(".ecsa-backup-export"),this.importButton=document.querySelector(".ecsa-backup-import"),this.fileInput=document.querySelector(".ecsa-backup-file"),this.status=document.querySelector(".ecsa-backup-status"),!(!this.exportButton||!this.importButton||!this.fileInput||!this.status)&&(this.exportButton.addEventListener("click",()=>this.export()),this.importButton.addEventListener("click",()=>this.fileInput.click()),this.fileInput.addEventListener("change",()=>this.importFile()),this.refreshLastBackupStatus())},getLastBackupAt(){let e=GM_getValue("ecsa.lastBackupAt",null);return!e||Number.isNaN(Date.parse(e))?null:e},refreshLastBackupStatus(){if(!this.status)return;let e=this.getLastBackupAt();e?(this.status.hidden=!1,this.status.textContent=r.t("lastBackup",{date:r.formatDate(e)}),this.status.classList.remove("is-error")):(this.status.hidden=!0,this.status.textContent="",this.status.classList.remove("is-error"))},setStatus(e,a=!1,i={}){if(this.status){if(clearTimeout(this.statusTimer),!e){this.refreshLastBackupStatus();return}this.status.hidden=!1,this.status.textContent=e,this.status.classList.toggle("is-error",a),i.transient&&(this.statusTimer=setTimeout(()=>this.refreshLastBackupStatus(),4e3))}},downloadViaBrowser(e,a){let i=new Blob([e],{type:"application/json;charset=utf-8"}),t=URL.createObjectURL(i);try{let o=document.createElement("a");o.href=t,o.download=a,o.rel="noopener",document.body.appendChild(o),o.click(),o.remove()}finally{URL.revokeObjectURL(t)}},export(){let e=new Date().toISOString(),a={formatVersion:1,exportedAt:e,notes:g.all()},i=JSON.stringify(a,null,2),t=`ecsa-notes-${e.slice(0,10)}.json`;this.setStatus(r.t("preparingBackup"));let o=()=>{GM_setValue("ecsa.lastBackupAt",e),this.refreshLastBackupStatus()};try{if(typeof GM_download=="function"){let l=`data:application/json;charset=utf-8,${encodeURIComponent(i)}`;GM_download({url:l,name:t,saveAs:!0,onload:o,onerror:()=>this.setStatus(r.t("backupFailed"),!0),ontimeout:()=>this.setStatus(r.t("backupTimedOut"),!0)});return}this.downloadViaBrowser(i,t),o()}catch{this.setStatus(r.t("backupFailed"),!0)}},validate(e){if(!e||e.formatVersion!==1||!Array.isArray(e.notes))throw new Error(r.t("malformedBackup"));if(typeof e.exportedAt!="string"||Number.isNaN(Date.parse(e.exportedAt)))throw new Error(r.t("invalidExportDate"));let a=new Set;return e.notes.map(i=>{if(!i||typeof i!="object")throw new Error(r.t("invalidNoteRecord"));let t=g.normalizeId(i.id);if(!t||t!==String(i.id))throw new Error(r.t("invalidAssetId"));if(a.has(t))throw new Error(r.t("duplicateAssetId",{id:t}));if(typeof i.text!="string")throw new Error(r.t("invalidNoteText",{id:t}));if(i.tags!==void 0&&!Array.isArray(i.tags))throw new Error(r.t("invalidNoteRecord"));if(i.reviewed!==void 0&&typeof i.reviewed!="boolean")throw new Error(r.t("invalidNoteRecord"));if(typeof i.createdAt!="string"||Number.isNaN(Date.parse(i.createdAt)))throw new Error(r.t("invalidCreationDate",{id:t}));if(typeof i.updatedAt!="string"||Number.isNaN(Date.parse(i.updatedAt)))throw new Error(r.t("invalidUpdateDate",{id:t}));return a.add(t),{id:t,text:i.text,tags:B(i.tags),reviewed:i.reviewed===!0,createdAt:i.createdAt,updatedAt:i.updatedAt}})},async importFile(){let e=this.fileInput.files?.[0];if(e)try{let a=JSON.parse(await e.text()),i=this.validate(a);if(!window.confirm(r.t("importConfirm",{count:i.length}))){this.setStatus(r.t("importCancelled"),!1,{transient:!0});return}g.import(i),we.refresh(),this.setStatus(r.t("importCompleted",{count:i.length}),!1,{transient:!0})}catch(a){this.setStatus(r.t("importFailed",{error:a.message}),!0)}finally{this.fileInput.value=""}}},we={init(){window.addEventListener("resize",()=>this.scheduleLayoutClamp()),document.addEventListener("ecsa:notes-setting-changed",t=>{t.detail?.enabled===!1&&this.overlay?.classList.contains("is-open")&&this.closeWithoutPrompt()}),document.addEventListener("keydown",t=>{if(t.key==="Escape"&&this.overlay?.classList.contains("is-open")){if(t.preventDefault(),this.dirty&&!this.saveNow(!0))return;this.hideTagSuggestions(),this.closeWithoutPrompt()}}),document.addEventListener("click",t=>{if(this.overlay?.classList.contains("is-open")){if(this.tagEditing&&!t.target.closest(".ecsa-note-tags")){this.exitTagEditMode();return}this.tagSuggestions&&!this.tagSuggestions.hidden&&!t.target.closest(".ecsa-note-tags")&&this.hideTagSuggestions()}}),document.addEventListener("click",t=>{let o=t.target.closest(".ecsa-card-note-indicator");if(!o)return;t.preventDefault(),t.stopImmediatePropagation();let l=o.closest("li.materialCard");if(!l)return;let u=l.querySelector('a[href*="/detail?id="]');this.open(g.getCardAssetId(l),u?.href)},!0);let e=g.normalizeId(new URLSearchParams(window.location.search).get("id"));if(!/^\/[^/]+\/detail\/?$/.test(window.location.pathname)||!e)return;this.assetId=e,this.assetUrl=window.location.href,g.migrateLegacy(e);let i=()=>{let t=Array.from(document.querySelectorAll(".commonButtonContainer.pcTabOnly, .commonButtonContainer.spOnly"));if(!t.length){let l=document.querySelector(".materialInformation__contentsId.jsContentsIdTop");l&&(t=[l])}let o=t.filter(l=>!l.querySelector(".ecsa-note-button"));o.length&&(this.createButtons(o),this.ensureDialog())};i(),window.addEventListener("load",i,{once:!0})},getNote(){let e=g.get(this.assetId)?.text;return typeof e=="string"?e:""},getTags(){return B(this.tags)},makeDisplayChip(e){let a=document.createElement("span");a.className="ecsa-note-tag-chip ecsa-note-tag-chip-display",a.dataset.tag=e;let i=document.createElement("span");return i.className="ecsa-note-tag-chip-label",i.textContent=e,a.appendChild(i),a},makeEditorChip(e){let a=document.createElement("span");a.className="ecsa-note-tag-chip ecsa-note-tag-chip-editable",a.dataset.tag=e,a.tabIndex=0,a.setAttribute("role","button"),a.setAttribute("aria-label",r.t("tagRemove",{tag:e}));let i=document.createElement("span");i.className="ecsa-note-tag-chip-label",i.textContent=e;let t=document.createElement("button");return t.type="button",t.className="ecsa-note-tag-chip-remove",t.textContent="×",t.setAttribute("aria-label",r.t("tagRemove",{tag:e})),t.addEventListener("click",o=>{o.stopPropagation(),this.removeTag(e),this.tagInput.focus()}),a.append(i,t),a.addEventListener("keydown",o=>{["Enter","Backspace","Delete"].includes(o.key)&&(o.preventDefault(),o.stopPropagation(),this.removeTag(e),this.tagInput.focus())}),a},renderTagDisplay(){if(!this.tagDisplayChips)return;let e=this.getTags();this.tagDisplayChips.replaceChildren(),e.forEach(i=>this.tagDisplayChips.appendChild(this.makeDisplayChip(i)));let a=e.length?r.t("tagEdit"):r.t("tagAddHint");this.tagEditLabel.textContent=a,this.tagEditButton.setAttribute("aria-label",a)},renderTagEditorChips(){this.tagEditorChips&&(this.tagEditorChips.replaceChildren(),this.getTags().forEach(e=>{this.tagEditorChips.appendChild(this.makeEditorChip(e))}))},syncTagViews(){this.renderTagDisplay(),this.renderTagEditorChips()},setTagEditMode(e){this.tagEditing=!!e,!(!this.tagDisplay||!this.tagEditor)&&(this.tagDisplay.hidden=this.tagEditing,this.tagEditor.hidden=!this.tagEditing,this.dialog&&this.dialog.classList.toggle("ecsa-tag-editing",this.tagEditing),this.tagEditing||this.hideTagSuggestions(),this.syncTagViews(),this.tagEditing&&(this.tagInput.focus(),this.renderTagSuggestions()))},enterTagEditMode(){this.setTagEditMode(!0)},exitTagEditMode(){if(!this.tagEditing)return;let e=G(this.tagInput.value);e&&this.addTag(e),this.setTagEditMode(!1)},makeTagSuggestion(e,a,i){let t=document.createElement("li");t.className="ecsa-note-tag-suggestion",t.setAttribute("role","option"),t.dataset.tag=e;let o=document.createElement("span");if(o.textContent=a?r.t("tagCreate",{tag:e}):e,t.appendChild(o),!a){let l=document.createElement("span");l.className="ecsa-note-tag-suggestion-count",l.textContent=String(i),t.appendChild(l)}return t.addEventListener("mousedown",l=>{l.preventDefault(),this.addTag(e,{keepSuggestions:l.shiftKey})}),t},renderTagSuggestions(){if(!this.tagInput||!this.tagSuggestions)return;let e=G(this.tagInput.value),a=e.toLowerCase(),i=new Set(this.getTags().map(u=>u.toLowerCase())),t=g.allTags().filter(({tag:u})=>!i.has(u.toLowerCase())),o,l=!1;e?(o=t.filter(({tag:u})=>u.toLowerCase().includes(a)).slice(0,8),l=t.some(({tag:u})=>u.toLowerCase()===a)):o=t.slice(0,tt),this.tagSuggestions.replaceChildren(),e&&!l&&this.tagSuggestions.appendChild(this.makeTagSuggestion(e,!0)),o.forEach(({tag:u,count:y})=>{this.tagSuggestions.appendChild(this.makeTagSuggestion(u,!1,y))}),this.tagSuggestions.children.length?this.tagSuggestions.hidden=!1:this.hideTagSuggestions()},hideTagSuggestions(){this.tagSuggestions&&(this.tagSuggestions.hidden=!0,this.tagSuggestions.replaceChildren())},onTagInputKeydown(e){if(e.key==="Enter"){e.preventDefault();let a=G(this.tagInput.value);a&&this.addTag(a,{keepSuggestions:e.shiftKey})}else e.key==="Backspace"&&!this.tagInput.value&&this.tags.length&&(e.preventDefault(),this.removeTag(this.tags[this.tags.length-1]))},addTag(e,{keepSuggestions:a=!1}={}){let i=G(e);if(!i)return;let t=this.getTags(),o=t.some(l=>l.toLowerCase()===i.toLowerCase());if(this.tagInput.value="",!o&&t.length>=20){this.setStatus(r.t("tagLimitReached",{count:20}),!0),a||this.hideTagSuggestions();return}o||(this.tags=[...t,i],this.syncTagViews(),this.scheduleSave()),a?this.renderTagSuggestions():this.hideTagSuggestions()},removeTag(e){let a=G(e).toLowerCase();this.tags=this.getTags().filter(i=>i.toLowerCase()!==a),this.syncTagViews(),this.scheduleSave(),this.tagInput===document.activeElement&&this.renderTagSuggestions()},makeButton(e,a,i){let t=document.createElement("button");return t.type="button",t.className=`whiteSquareButton icon-wrapper ${e}`,t.innerHTML=`<i class="fa ${a}" aria-hidden="true"></i>`,t.addEventListener("mousedown",o=>{o.button===0&&o.preventDefault()}),t.addEventListener("click",i),t},createButtons(e){this.buttonGroups=this.buttonGroups||[],e.forEach(a=>{let i=this.makeButton("ecsa-note-button","fa-pencil ecsa-note-icon",()=>this.open()),t=this.makeButton("ecsa-review-button","fa-ban ecsa-review-icon",()=>this.toggleReviewed()),o=document.createElement("div");o.className="whiteSquareButtonWrapper ecsa-note-button-wrapper",o.appendChild(i);let l=document.createElement("div");l.className="whiteSquareButtonWrapper ecsa-review-button-wrapper",l.appendChild(t);let u=a.querySelector(".shareButton"),y=u?u.closest(".whiteSquareButtonWrapper"):null;if(y)y.after(o,l);else{let f=a.querySelectorAll(".whiteSquareButtonWrapper"),N=f[f.length-1];N?N.after(o,l):(a.appendChild(o),a.appendChild(l))}this.buttonGroups.push({note:i,review:t})}),this.button=this.buttonGroups[0]?.note,this.reviewButton=this.buttonGroups[0]?.review,this.updateButton()},blurButtons(){(this.buttonGroups||[]).forEach(({note:e})=>e.blur())},blurReviewButtons(){(this.buttonGroups||[]).forEach(({review:e})=>e.blur())},ensureDialog(){this.overlay||(this.overlay=document.createElement("div"),this.overlay.className="ecsa-note-overlay",this.overlay.innerHTML=`
                <section class="ecsa-note-dialog" role="dialog" aria-modal="true" aria-labelledby="ecsa-note-title">
                    <div class="ecsa-note-header">
                        <div class="ecsa-note-title-group">
                            <h2 id="ecsa-note-title">${r.t("noteTitle")}</h2>
                            <button type="button" class="btn btn-default btn-xs ecsa-note-copy" title="${r.t("copyNote")}" aria-label="${r.t("copyNote")}">
                                <i class="fa fa-copy" aria-hidden="true"></i>
                            </button>
                        </div>
                        <button type="button" class="ecsa-note-close" aria-label="${r.t("close")}">×</button>
                    </div>
                    <p class="ecsa-note-context"></p>
                    <textarea class="ecsa-note-textarea"></textarea>
                    <div class="ecsa-note-tags">
                        <div class="ecsa-note-tag-display">
                            <div class="ecsa-note-tag-display-chips"></div>
                            <button type="button" class="ecsa-note-tag-edit-button">
                                <i class="fa fa-pencil" aria-hidden="true"></i>
                                <span class="ecsa-note-tag-edit-label"></span>
                            </button>
                        </div>
                        <div class="ecsa-note-tag-editor" hidden>
                            <div class="ecsa-note-tag-editor-chips"></div>
                            <input type="text" class="ecsa-note-tag-input" autocomplete="off"
                                placeholder="${r.t("tagInputPlaceholder")}"
                                aria-label="${r.t("tagInputPlaceholder")}" />
                            <ul class="ecsa-note-tag-suggestions" role="listbox" hidden></ul>
                        </div>
                    </div>
                    <p class="ecsa-note-status" role="status" aria-live="polite"></p>
                    <div class="ecsa-note-actions">
                        <button type="button" class="btn btn-danger ecsa-note-delete">${r.t("delete")}</button>
                        <button type="button" class="btn btn-primary ecsa-note-save">${r.t("save")}</button>
                    </div>
                    <div class="ecsa-note-resize-handle" title="${r.t("resizePanel")}" aria-hidden="true"></div>
                </section>
            `,this.dialog=this.overlay.querySelector(".ecsa-note-dialog"),this.textarea=this.overlay.querySelector(".ecsa-note-textarea"),this.status=this.overlay.querySelector(".ecsa-note-status"),this.context=this.overlay.querySelector(".ecsa-note-context"),this.deleteButton=this.overlay.querySelector(".ecsa-note-delete"),this.tagDisplay=this.overlay.querySelector(".ecsa-note-tag-display"),this.tagDisplayChips=this.overlay.querySelector(".ecsa-note-tag-display-chips"),this.tagEditButton=this.overlay.querySelector(".ecsa-note-tag-edit-button"),this.tagEditLabel=this.overlay.querySelector(".ecsa-note-tag-edit-label"),this.tagEditor=this.overlay.querySelector(".ecsa-note-tag-editor"),this.tagEditorChips=this.overlay.querySelector(".ecsa-note-tag-editor-chips"),this.tagInput=this.overlay.querySelector(".ecsa-note-tag-input"),this.tagSuggestions=this.overlay.querySelector(".ecsa-note-tag-suggestions"),this.tags=[],this.tagEditing=!1,this.textarea.addEventListener("input",()=>this.scheduleSave()),this.tagEditButton.addEventListener("click",()=>this.enterTagEditMode()),this.tagInput.addEventListener("input",()=>this.renderTagSuggestions()),this.tagInput.addEventListener("focus",()=>this.renderTagSuggestions()),this.tagInput.addEventListener("keydown",e=>this.onTagInputKeydown(e)),this.tagSuggestions.addEventListener("mousedown",e=>{let a=e.target.closest(".ecsa-note-tag-suggestion");a&&(e.preventDefault(),this.addTag(a.dataset.tag,{keepSuggestions:e.shiftKey}))}),this.overlay.querySelector(".ecsa-note-copy").addEventListener("click",()=>this.copy()),this.overlay.querySelector(".ecsa-note-close").addEventListener("click",()=>this.closeWithoutPrompt()),this.overlay.querySelector(".ecsa-note-save").addEventListener("click",()=>this.saveAndClose()),this.deleteButton.addEventListener("click",()=>this.delete()),this.overlay.addEventListener("click",e=>{e.target===this.overlay&&this.requestClose()}),this.setupPanelInteraction(),document.body.appendChild(this.overlay))},getPanelDefaultInset(){return window.innerWidth<=600?8:16},clampPanelLayout(e){let t=window.innerWidth,o=window.innerHeight,l=Math.min(Math.max(e.width,280),t),u=Math.min(Math.max(e.height,240),o),y=Math.min(Math.max(e.left,0),window.innerWidth-l),f=Math.min(Math.max(e.top,0),window.innerHeight-u);return{left:y,top:f,width:l,height:u}},loadPanelLayout(){let e=GM_getValue("ecsa.notePanelLayout",null);if(!e){let a=GM_getValue("ecsa.notePanelSize",null);a?.width&&a?.height&&(e={width:a.width,height:a.height})}return e},savePanelLayout(e){GM_setValue("ecsa.notePanelLayout",e)},computeDefaultPanelLayout(){let e=this.getPanelDefaultInset(),a=Math.min(640,window.innerWidth-e*2),i=Math.min(600,window.innerHeight-e*2),t=window.innerWidth-e-a,o=e,l=t+a;return document.querySelectorAll("header, .layout__materialHeader").forEach(y=>{let f=y.getBoundingClientRect(),N=f.width>0&&f.height>0&&f.bottom>e&&f.top<window.innerHeight,L=f.right>t&&f.left<l;N&&L&&(o=Math.max(o,Math.ceil(f.bottom+e)))}),this.clampPanelLayout({left:t,top:o,width:a,height:i})},applyPanelLayout(e){if(!this.overlay)return;let a=this.clampPanelLayout(e);return this.overlay.style.left=`${Math.round(a.left)}px`,this.overlay.style.top=`${Math.round(a.top)}px`,this.overlay.style.width=`${Math.round(a.width)}px`,this.overlay.style.height=`${Math.round(a.height)}px`,this.overlay.style.right="auto",a},getCurrentPanelLayout(){let e=this.overlay.getBoundingClientRect();return{left:e.left,top:e.top,width:e.width,height:e.height}},setupPanelInteraction(){let e=this.overlay.querySelector(".ecsa-note-header"),a=this.overlay.querySelector(".ecsa-note-resize-handle");this.onPanelPointerMove=i=>{if(!this.panelInteraction)return;let t=this.panelInteraction;t.type==="drag"?this.applyPanelLayout({left:t.startLeft+(i.clientX-t.startX),top:t.startTop+(i.clientY-t.startY),width:t.startWidth,height:t.startHeight}):this.applyPanelLayout({left:t.startLeft,top:t.startTop,width:t.startWidth+(i.clientX-t.startX),height:t.startHeight+(i.clientY-t.startY)})},this.onPanelPointerEnd=()=>{this.panelInteraction&&(this.overlay.classList.remove("is-dragging","is-resizing"),document.removeEventListener("mousemove",this.onPanelPointerMove),document.removeEventListener("mouseup",this.onPanelPointerEnd),this.savePanelLayout(this.getCurrentPanelLayout()),this.panelInteraction=null)},e.addEventListener("mousedown",i=>{if(i.button!==0||i.target.closest("button"))return;i.preventDefault(),i.stopPropagation();let t=this.getCurrentPanelLayout();this.panelInteraction={type:"drag",startX:i.clientX,startY:i.clientY,startLeft:t.left,startTop:t.top,startWidth:t.width,startHeight:t.height},this.overlay.classList.add("is-dragging"),document.addEventListener("mousemove",this.onPanelPointerMove),document.addEventListener("mouseup",this.onPanelPointerEnd)}),a.addEventListener("mousedown",i=>{if(i.button!==0)return;i.preventDefault(),i.stopPropagation();let t=this.getCurrentPanelLayout();this.panelInteraction={type:"resize",startX:i.clientX,startY:i.clientY,startLeft:t.left,startTop:t.top,startWidth:t.width,startHeight:t.height},this.overlay.classList.add("is-resizing"),document.addEventListener("mousemove",this.onPanelPointerMove),document.addEventListener("mouseup",this.onPanelPointerEnd)})},applySavedPanelLayout(){let e=this.loadPanelLayout();if(e?.left!=null&&e?.top!=null&&e?.width&&e?.height)this.applyPanelLayout(e);else if(e?.width&&e?.height){let a=this.computeDefaultPanelLayout();this.applyPanelLayout({...a,width:e.width,height:e.height})}else this.applyPanelLayout(this.computeDefaultPanelLayout())},scheduleLayoutClamp(){!this.overlay?.classList.contains("is-open")||this.panelInteraction||this.layoutClampFrame||(this.layoutClampFrame=window.requestAnimationFrame(()=>{this.layoutClampFrame=null,!(!this.overlay?.classList.contains("is-open")||this.panelInteraction)&&this.applyPanelLayout(this.getCurrentPanelLayout())}))},open(e=this.assetId,a=this.assetUrl||window.location.href){if(!q.isNotesEnabled())return;let i=g.normalizeId(e);if(!i)return;if(this.overlay?.classList.contains("is-open")&&this.assetId===i){this.textarea.focus();return}if(this.overlay?.classList.contains("is-open")&&this.assetId&&this.assetId!==i&&this.dirty&&!window.confirm(r.t("exitWithoutSaving")))return;clearTimeout(this.saveTimer),this.assetId=i,this.assetUrl=a||window.location.href,g.migrateLegacy(i),this.ensureDialog(),this.context&&(this.context.textContent=r.t("assetId",{id:i}));let t=this.getNote();this.tags=B(g.get(i)?.tags),this.tagInput.value="",this.setTagEditMode(!1),this.textarea.value=t,this.dirty=!1,this.setStatus(t||this.tags.length?r.t("savedLocally"):""),this.deleteButton.hidden=!g.hasNote(i),this.overlay.classList.add("is-open"),this.applySavedPanelLayout(),this.textarea.focus(),this.blurButtons()},async copy(){let e=this.getTags(),a=`${r.t("copiedAssetUrl")}: ${this.assetUrl||window.location.href}
${r.t("copiedNotes")}: ${this.textarea.value}`+(e.length?`
${r.t("copiedTags")}: ${e.join(", ")}`:"");try{if(typeof GM_setClipboard=="function")GM_setClipboard(a,"text");else if(navigator.clipboard?.writeText)await navigator.clipboard.writeText(a);else{let i=document.createElement("textarea");i.value=a,i.style.position="fixed",i.style.opacity="0",document.body.appendChild(i),i.select();let t=document.execCommand("copy");if(i.remove(),!t)throw new Error(r.t("clipboardUnavailable"))}this.setStatus(r.t("copied"))}catch(i){this.setStatus(r.t("copyFailed",{error:i.message}),!0)}},scheduleSave(){this.dirty=!0,this.setStatus(r.t("saving")),clearTimeout(this.saveTimer),this.saveTimer=setTimeout(()=>this.saveNow(),500)},saveNow(e=!1){if(clearTimeout(this.saveTimer),!this.dirty&&!e)return!0;try{return g.set(this.assetId,this.textarea.value,this.tags),this.dirty=!1,this.setStatus(r.t("savedLocally")),this.deleteButton.hidden=!g.hasNote(this.assetId),this.updateButton(),!0}catch(a){return this.setStatus(r.t("saveFailed",{error:a.message}),!0),!1}},saveAndClose(){this.saveNow(!0)&&(this.overlay.classList.remove("is-open"),this.blurButtons())},requestClose(e=!1){(e||this.dirty)&&!window.confirm(r.t("exitWithoutSaving"))||this.closeWithoutPrompt()},closeWithoutPrompt(){clearTimeout(this.saveTimer),this.dirty=!1,this.textarea.value=this.getNote(),this.tags=B(g.get(this.assetId)?.tags),this.tagInput.value="",this.setTagEditMode(!1),this.overlay.classList.remove("is-open"),this.blurButtons()},delete(){if(!(q.isDeleteConfirmEnabled()&&!window.confirm(r.t("deleteConfirm"))))try{g.set(this.assetId,"",[]),this.tags=[],this.tagInput.value="",this.setTagEditMode(!1),this.textarea.value="",this.dirty=!1,this.updateButton(),this.overlay.classList.remove("is-open"),this.blurButtons()}catch(e){this.setStatus(r.t("deleteFailed",{error:e.message}),!0)}},setStatus(e,a=!1){this.status.textContent=e,this.status.classList.toggle("is-error",a)},refresh(){this.overlay?.classList.contains("is-open")&&(this.textarea.value=this.getNote(),this.tags=B(g.get(this.assetId)?.tags),this.tagInput.value="",this.setTagEditMode(!1),this.dirty=!1,this.setStatus(r.t("savedLocally"))),this.updateButton()},toggleReviewed(){if(!q.isNotesEnabled())return;let e=g.get(this.assetId)?.reviewed===!0;g.setReviewed(this.assetId,!e),this.updateButton(),this.blurReviewButtons()},updateButton(){if(!this.buttonGroups||!this.buttonGroups.length)return;let e=g.get(this.assetId),a=typeof e?.text=="string"?e.text.trim():"",i=B(e?.tags),t=g.hasNote(this.assetId),o=r.t(t?"editNote":"addNote"),l=t?a||i.join(", "):r.t("addNote"),u=g.get(this.assetId)?.reviewed===!0,y=u?r.t("reviewed"):r.t("markReviewed");this.buttonGroups.forEach(({note:f,review:N})=>{f.querySelector(".ecsa-note-icon").classList.toggle("is-active",t),f.dataset.noteTooltip=l,f.title="",f.setAttribute("aria-label",o),N.querySelector(".ecsa-review-icon").classList.toggle("is-active",u),N.dataset.noteTooltip=y,N.title="",N.setAttribute("aria-label",y)})}};function ze(e){document.addEventListener("click",i,!0);let a=null;function i(t){if(!e.values.openInNewTab||t.metaKey||t.ctrlKey||t.shiftKey||t.button===1||t.target.closest(".ecsa-card-indicator"))return;let o=t.target.closest(".materialCard__thumbmailBlock"),l=t.target.closest(".materialCard__cardContentBlock");if(o||l){let y=((o||l).querySelector("a[href]")||o||l).href;if(!y||y.includes("javascript:void(0)"))return;t.preventDefault(),t.stopImmediatePropagation(),t.detail===2?(clearTimeout(a),a=null,typeof GM_openInTab<"u"?GM_openInTab(y,{active:!1,insert:!0,setParent:!0}):window.open(y,"_blank")):t.detail===1&&(a=setTimeout(()=>{window.location.href=y},200))}}}function Ve(e,a){let i=()=>({category:e.t("sortCategory"),time:e.t("sortDefault")}),t=()=>{if(window.location.href.includes("starred")){let s=document.querySelector(".btn-group.selectFilter");if(s){let n=s.querySelector("a");if(n)return n.textContent.trim()}}else{let s=document.querySelector(".dropdown.selectFilter");if(s){let n=s.querySelector("ul.dropdown-menu");if(n){let c=n.querySelector("li:first-child a");if(c)return c.textContent.trim()}}}},o={},l=[],u=!1,y=document.querySelector("ul.layput__cardPanel");if(!y)return;let f=!1,N=[],L=t(),H=i(),I="",ne=window.location.href.includes("starred"),Re=(()=>{if(!ne)return null;try{let s=new URL(window.location.href).searchParams.get("filter");if(s==="downloaded"||s==="not_downloaded")return s}catch{}return null})(),Y=ne&&!Re;ne?I="s":I="d";let Z=["free","clippy","gold"],oe=["purchased","notPurchased"],Ne={free:".materialCard__priceFree",clippy:".materialCard__priceClippy",gold:".materialCard__priceGold"},re=(s,n)=>n>0?`${s}(${n})`:s,Q=s=>{try{let n=localStorage.getItem(s);if(!n)return[];let c=JSON.parse(n);return Array.isArray(c)?c.filter(d=>typeof d=="string"):[]}catch{return[]}},le=s=>{let n=s.querySelector("a[href*='/search?type=']");return n?n.textContent.trim():""},Me=s=>Z.filter(n=>s.querySelector(Ne[n])),Ue=s=>s.querySelector(".materialCard__purchased, .purchasedItem")?"purchased":"notPurchased",$=(s,n)=>{if(s.length!==n.length)return!1;let c=new Set(n);return s.every(d=>c.has(d))},_=()=>{let s=Q(I+"typeFilter").filter(c=>N.includes(c));if(s.length)return s;let n=localStorage.getItem(I+"filtered");if(n&&n!==L&&N.includes(n)){let c=[n];return localStorage.setItem(I+"typeFilter",JSON.stringify(c)),c}return[]},Se=s=>{localStorage.setItem(I+"typeFilter",JSON.stringify(s))},j=()=>Q(I+"priceFilter").filter(s=>Z.includes(s)),W=()=>Y?Q(I+"purchaseFilter").filter(s=>oe.includes(s)):[],ke=s=>{localStorage.setItem(I+"priceFilter",JSON.stringify(s))},Ce=s=>{localStorage.setItem(I+"purchaseFilter",JSON.stringify(s))},ce=s=>{let n=_();return n.length?n.includes(le(s)):!0},ee=s=>{let n=j();return n.length?n.some(c=>s.querySelector(Ne[c])):!0},te=s=>{let n=W();if(!n.length)return!0;let c=!!s.querySelector(".materialCard__purchased, .purchasedItem");return n.some(d=>d==="purchased"?c:!c)},U=()=>a.isNotesEnabled()&&localStorage.getItem(I+"notesOnly")==="1",de=s=>{localStorage.setItem(I+"notesOnly",s?"1":"0")},R=()=>Q(I+"tagFilter"),K=s=>{localStorage.setItem(I+"tagFilter",JSON.stringify(s))},_e=s=>g.get(g.getCardAssetId(s)),Ee=s=>U()?g.hasNote(g.getCardAssetId(s)):!0,Oe=s=>{let n=a.isNotesEnabled()?R():[];return n.length?Pe(_e(s),n):!0},ae=s=>Ee(s)&&Oe(s),Ge=()=>{let s=new Set;return l.forEach(n=>{if(ee(n)&&te(n)&&ae(n)){let c=le(n);c&&s.add(c)}}),s},He=()=>{let s=new Set;return l.forEach(n=>{ce(n)&&te(n)&&ae(n)&&Me(n).forEach(c=>s.add(c))}),s},$e=()=>{let s=new Set;return l.forEach(n=>{ce(n)&&ee(n)&&ae(n)&&s.add(Ue(n))}),s},je=()=>{let s=new Map(g.all().map(c=>[c.id,c.tags||[]])),n=new Set;return l.forEach(c=>{ce(c)&&ee(c)&&te(c)&&Ee(c)&&(s.get(g.getCardAssetId(c))||[]).forEach(d=>n.add(d))}),n},ue=null,pe=null,ie=null,he=null,ge=null,O=null,fe=null,se=(s,n,c)=>{let d=[],k=!1;return s.querySelectorAll(`input[data-group="${n}"]`).forEach(p=>{let E=p.closest("li"),x=c.has(p.value);if(E&&E.hidden===x&&(E.hidden=!x,k=!0),!x){p.checked&&(p.checked=!1,k=!0);return}p.checked&&d.push(p.value)}),{checked:d,visibilityChanged:k}},M=()=>{if(!(!ue||!ie)){for(let s=0;s<5;s++){let n=Ge(),c=He(),d=Y?$e():null,k=je(),p=se(ue,"type",n),E=se(ie,"price",c),x=d?se(ie,"purchase",d):{checked:[],visibilityChanged:!1},S=ge?se(ge,"tag",k):{checked:[],visibilityChanged:!1},F=_(),A=j(),V=W(),D=R(),m=!1;if($(p.checked,F)||(Se(p.checked),m=!0),$(E.checked,A)||(ke(E.checked),m=!0),Y&&!$(x.checked,V)&&(Ce(x.checked),m=!0),$(S.checked,D)||(K(S.checked),m=!0),!m&&!p.visibilityChanged&&!E.visibilityChanged&&!x.visibilityChanged&&!S.visibilityChanged)break}pe&&pe(),he&&he(),O&&O(),ye()}},We=()=>{let s=_();return s.length?f?s.slice().sort().flatMap(n=>o[n]||[]):l.filter(n=>s.includes(le(n))):f?Object.keys(o).sort().flatMap(n=>o[n]):[...l]},z=()=>{let s=We().filter(n=>ee(n)&&te(n)&&ae(n));y.innerHTML="",s.forEach(n=>{y.appendChild(n)})},me=s=>{localStorage.setItem(I+"sorted",s===!0?1:0),f=s;let n=document.getElementById("sortButton");n.textContent=f?H.time:H.category,z()},ye=()=>{let s=document.getElementById("sortButton");s&&(_().length===1?(f&&me(!1),s.disabled=!0):s.disabled=!1)},Ke=()=>{let s=document.querySelectorAll("li.materialCard");l=Array.from(s),u=!0,s.forEach(d=>{let k=d.querySelector("a[href*='/search?type=']");if(k){let p=k.textContent.trim();N.includes(p)||N.push(p),p&&(o[p]||(o[p]=[]),o[p].push(d))}});let n=document.querySelector(".btn.btn-default.operationButton.favoriteButton");if(n){let d=document.createElement("button");d.type="button",d.className="btn btn-primary ecsa-toolbar-control",d.id="sortButton",d.textContent=H.category,d.addEventListener("click",function(){f=!f,d.textContent=f?H.time:H.category,me(f)}),n.parentNode.insertBefore(d,n.nextSibling);let k=Xe([...N]);n.parentNode.insertBefore(k,d.nextSibling);let p=Je();n.parentNode.insertBefore(p,k.nextSibling);let E=Ye();n.parentNode.insertBefore(E,p.nextSibling),M(),Le()}localStorage.getItem(I+"sorted")==1?me(!0):(_().length||j().length||W().length||U()||R().length)&&z(),ye()};function Xe(s){let n=document.createElement("div");n.className="dropdown ecsa-filter-dropdown";let c=document.createElement("button");c.className="btn btn-default dropdown-toggle filterButton ecsa-filter-button",c.id="filterButton",c.type="button",c.setAttribute("data-toggle","dropdown"),c.setAttribute("aria-haspopup","true"),c.setAttribute("aria-expanded","false");let d=document.createElement("span");d.className="caret";let k=()=>{c.textContent=re(e.t("filterTypeSection"),_().length),c.appendChild(d)},p=document.createElement("ul");p.className="dropdown-menu ecsa-filter-menu",p.addEventListener("click",x=>{x.stopPropagation()});let E=()=>{let x=[...p.querySelectorAll('input[data-group="type"]')].filter(S=>S.checked&&!S.closest("li")?.hidden).map(S=>S.value).filter(S=>s.includes(S));Se(x),M(),ye(),z()};return s.forEach(x=>{let S=document.createElement("li"),F=document.createElement("a");F.href="#",F.className="ecsa-multi-filter-option";let A=document.createElement("input");A.type="checkbox",A.value=x,A.dataset.group="type",A.checked=_().includes(x);let V=document.createElement("span");V.textContent=x,F.appendChild(A),F.appendChild(V),S.appendChild(F),p.appendChild(S),F.addEventListener("click",D=>{D.preventDefault(),D.stopPropagation(),D.target!==A&&(A.checked=!A.checked),E()}),A.addEventListener("click",D=>{D.stopPropagation()}),A.addEventListener("change",E)}),ue=p,pe=k,k(),n.appendChild(c),n.appendChild(p),n}function Je(){let s={free:e.t("filterFree"),clippy:e.t("filterClippy"),gold:e.t("filterGold")},c=(()=>{if(e.locale==="zh-CN")return null;let m=document.querySelector(".btn-group.selectFilter");if(!m)return null;let T=m.querySelector('a[href*="filter=downloaded"]')?.textContent.trim(),P=m.querySelector('a[href*="filter=not_downloaded"]')?.textContent.trim();return!T||!P?null:{purchased:T,notPurchased:P}})(),d={purchased:c?.purchased||e.t("filterPurchased"),notPurchased:c?.notPurchased||e.t("filterNotPurchased")},k=document.createElement("div");k.className="dropdown ecsa-filter-dropdown ecsa-multi-filter";let p=document.createElement("button");p.className="btn btn-default dropdown-toggle filterButton ecsa-filter-button",p.id="ecsaMultiFilterButton",p.type="button",p.setAttribute("data-toggle","dropdown"),p.setAttribute("aria-haspopup","true"),p.setAttribute("aria-expanded","false");let E=document.createElement("span");E.className="caret";let x=()=>{let m=j().length+W().length;p.textContent=re(e.t("pricePurchaseFilter"),m),p.appendChild(E)},S=document.createElement("ul");S.className="dropdown-menu ecsa-filter-menu ecsa-multi-filter-menu",S.addEventListener("click",m=>{m.stopPropagation()});let F={price:Z,purchase:oe},A=m=>{let T=[...S.querySelectorAll(`input[data-group="${m}"]`)].filter(P=>P.checked&&!P.closest("li")?.hidden).map(P=>P.value).filter(P=>F[m].includes(P));m==="price"?ke(T):Ce(T),M(),z()},V=m=>{let T=document.createElement("li");T.className="dropdown-header ecsa-multi-filter-header",T.textContent=m,S.appendChild(T)},D=(m,T,P)=>{let X=document.createElement("li"),v=document.createElement("a");v.href="#",v.className="ecsa-multi-filter-option";let h=document.createElement("input");h.type="checkbox",h.value=m,h.dataset.group=P,P==="price"?h.checked=j().includes(m):h.checked=W().includes(m);let b=document.createElement("span");b.textContent=T,v.appendChild(h),v.appendChild(b),X.appendChild(v),S.appendChild(X),v.addEventListener("click",w=>{w.preventDefault(),w.stopPropagation(),w.target!==h&&(h.checked=!h.checked),A(P)}),h.addEventListener("click",w=>{w.stopPropagation()}),h.addEventListener("change",()=>A(P))};if(V(e.t("filterPriceSection")),Z.forEach(m=>D(m,s[m],"price")),Y){let m=document.createElement("li");m.className="divider",S.appendChild(m),V(e.t("filterPurchaseSection")),oe.forEach(T=>D(T,d[T],"purchase"))}return ie=S,he=x,x(),k.appendChild(p),k.appendChild(S),k}function Ye(){let s=document.createElement("div");s.className="dropdown ecsa-toolbar-control ecsa-filter-dropdown ecsa-notes-filter";let n=document.createElement("button");n.className="btn btn-default dropdown-toggle filterButton ecsa-filter-button",n.id="ecsaNotesFilterButton",n.type="button",n.setAttribute("data-toggle","dropdown"),n.setAttribute("aria-haspopup","true"),n.setAttribute("aria-expanded","false");let c=document.createElement("span");c.className="caret";let d=document.createElement("ul");d.className="dropdown-menu ecsa-filter-menu ecsa-notes-filter-menu",d.addEventListener("click",v=>{v.stopPropagation()});let k=null,p=null,E=()=>{let v=U(),h=R(),b=!v&&h.length===0;k&&(k.checked=b),p&&(p.checked=v),d.querySelectorAll('input[data-group="tag"]').forEach(w=>{w.checked=h.includes(w.value)})},x=()=>{k&&E();let v=(U()?1:0)+R().length;n.textContent=re(e.t("filterNotesDropdown"),v),n.appendChild(c)},S=v=>{de(v),M(),z(),x()},F=()=>{let v=document.createElement("li"),h=document.createElement("a");h.href="#",h.className="ecsa-multi-filter-option";let b=document.createElement("input");b.type="checkbox",b.checked=!U()&&R().length===0,k=b;let w=document.createElement("span");w.textContent=e.t("filterAllAssets"),h.append(b,w),v.appendChild(h),d.appendChild(v),h.addEventListener("click",C=>{C.preventDefault(),C.stopPropagation(),de(!1),K([]),E(),M(),z(),x()}),b.addEventListener("click",C=>{C.stopPropagation()}),b.addEventListener("change",()=>{de(!1),K([]),E(),M(),z(),x()})},A=()=>{let v=document.createElement("li"),h=document.createElement("a");h.href="#",h.className="ecsa-multi-filter-option";let b=document.createElement("input");b.type="checkbox",b.dataset.group="notesOnly",b.checked=U(),p=b;let w=document.createElement("span");w.textContent=e.t("filterHasNotes"),h.append(b,w),v.appendChild(h),d.appendChild(v),h.addEventListener("click",C=>{C.preventDefault(),C.stopPropagation(),C.target!==b&&(b.checked=!b.checked),S(b.checked)}),b.addEventListener("click",C=>{C.stopPropagation()}),b.addEventListener("change",()=>S(b.checked))};F(),A();let V=document.createElement("li");V.className="divider",d.appendChild(V);let D=document.createElement("li");D.className="dropdown-header ecsa-multi-filter-header",D.textContent=e.t("filterTagSection"),d.appendChild(D);let m=d.children.length,T=()=>{let v=[...d.querySelectorAll('input[data-group="tag"]')].filter(h=>h.checked&&!h.closest("li")?.hidden).map(h=>h.value);K(v),M(),z(),x()},P=({tag:v,count:h})=>{let b=document.createElement("li"),w=document.createElement("a");w.href="#",w.className="ecsa-multi-filter-option";let C=document.createElement("input");C.type="checkbox",C.value=v,C.dataset.group="tag",C.checked=R().includes(v);let Ae=document.createElement("span");Ae.textContent=v;let ve=document.createElement("span");ve.className="ecsa-filter-option-count",ve.textContent=String(h),w.append(C,Ae,ve),b.appendChild(w),d.appendChild(b),w.addEventListener("click",J=>{J.preventDefault(),J.stopPropagation(),J.target!==C&&(C.checked=!C.checked),T()}),C.addEventListener("click",J=>{J.stopPropagation()}),C.addEventListener("change",T)},X=()=>{let v=new Set(g.allTags().map(({tag:w})=>w)),h=R(),b=h.filter(w=>v.has(w));$(b,h)||K(b),Array.from(d.children).slice(m).forEach(w=>w.remove()),g.allTags().forEach(P)};return ge=d,O=x,fe=()=>{X(),M(),x()},X(),x(),s.appendChild(n),s.appendChild(d),s}function Le(){let s=document.querySelector(".ecsa-notes-filter");if(!s)return;s.hidden=!a.isNotesEnabled();let n=s.querySelector('input[data-group="notesOnly"]');n&&(n.checked=U()),O&&O()}function Ze(){fe&&fe(),O&&O()}function be(){let s=window.location.pathname;return(s.includes("/download-list")||s.includes("/starred"))&&!s.includes("/download-list-monthly-plan-offer-ic-screen")}function at(){return window.location.pathname.includes("/search")}window.addEventListener("load",()=>{be()&&Ke()}),document.addEventListener("ecsa:notes-setting-changed",()=>{!u||!be()||(Le(),M(),z())}),document.addEventListener("ecsa:notes-changed",()=>{!u||!be()||(Ze(),(U()||R().length)&&z())}),document.addEventListener("keydown",s=>{s.key==="Escape"&&a.hidePanel()})}var qe={init(){this.render(),window.addEventListener("load",()=>this.render(),{once:!0}),document.addEventListener("ecsa:notes-changed",()=>this.render()),document.addEventListener("ecsa:notes-setting-changed",()=>this.render()),this.observer=new MutationObserver(()=>this.scheduleRender()),this.observer.observe(document.body,{childList:!0,subtree:!0})},scheduleRender(){this.renderFrame||(this.renderFrame=window.requestAnimationFrame(()=>{this.renderFrame=null,this.render()}))},render(){if(!q.isNotesEnabled()){document.querySelectorAll(".ecsa-card-indicators").forEach(a=>a.remove());return}let e=g.load().notes;document.querySelectorAll("li.materialCard").forEach(a=>{let i=g.getCardAssetId(a),t=i?e[i]:null,o=typeof t?.text=="string"?t.text.trim():"",l=t?.reviewed===!0,u=a.querySelector(".ecsa-card-indicators");if(!o&&!l){u?.remove();return}let y=a.querySelector(".materialCard__thumbmailBlock");if(!y)return;let f=JSON.stringify([o,l]);if(u?.dataset.state===f)return;let N=u||document.createElement("div");if(N.className="ecsa-card-indicators",N.dataset.state=f,N.replaceChildren(),o){let L=document.createElement("button");L.type="button",L.className="ecsa-card-indicator ecsa-card-note-indicator",L.dataset.noteTooltip=o,L.setAttribute("aria-label",r.t("editNote")),L.innerHTML='<i class="fa fa-pencil" aria-hidden="true"></i>',N.appendChild(L)}else if(l){let L=document.createElement("span");L.className="ecsa-card-indicator ecsa-card-reviewed-indicator",L.dataset.noteTooltip=r.t("reviewed"),L.setAttribute("role","img"),L.setAttribute("aria-label",r.t("reviewed")),L.innerHTML='<i class="fa fa-ban" aria-hidden="true"></i>',N.appendChild(L)}u||y.appendChild(N)})}};q.init();Fe.init();we.init();qe.init();ze(q);Ve(r,q);})();
