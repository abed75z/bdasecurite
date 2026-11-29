/* =========================================================
   ESPACE CLIENT — version espagnole (clients dont la langue est « es » dans l'admin, ex. Consulat de Colombie)
   Le portail est écrit en français ; ce module traduit l'affichage à la volée :
   textes exacts (dictionnaire), puis phrases avec des parties variables (règles), dates et mois.
   Les autres clients ne chargent jamais ce fichier.
   ========================================================= */

const MOIS_FR = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
const MOIS_ES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
const MOIS_COURTS_ES = ['ene.', 'feb.', 'mar.', 'abr.', 'may.', 'jun.', 'jul.', 'ago.', 'sept.', 'oct.', 'nov.', 'dic.'];
const JOURS_FR = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];
const JOURS_ES = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];

// Textes exacts (sans les espaces autour)
const ES = new Map(Object.entries({
  // menu et demandes
  Accueil: 'Inicio', Factures: 'Facturas', 'Heures de présence': 'Horas de presencia', 'Main courante': 'Minuta de servicio', Équipe: 'Equipo',
  Documents: 'Documentos', Messages: 'Mensajes', 'Mon compte': 'Mi cuenta',
  'Demande de renfort': 'Solicitud de refuerzo', 'Modification du planning': 'Cambio de horario', 'Signaler un problème': 'Reportar un problema',
  'Problème signalé': 'Problema reportado', 'Question sur une facture': 'Pregunta sobre una factura', 'Demande de document': 'Solicitud de documento',
  // erreurs et connexion
  'Connexion impossible. Vérifiez votre accès à internet.': 'No se pudo conectar. Verifique su conexión a internet.',
  'Votre session a expiré : reconnectez-vous.': 'Su sesión ha caducado: vuelva a iniciar sesión.', 'Connexion requise.': 'Debe iniciar sesión.',
  'Fichier trop lourd.': 'Archivo demasiado pesado.', 'Fichier trop lourd (15 Mo au plus).': 'Archivo demasiado pesado (15 MB como máximo).',
  'Formats acceptés : PDF, JPG, PNG ou WEBP.': 'Formatos aceptados: PDF, JPG, PNG o WEBP.', 'Écrivez votre message.': 'Escriba su mensaje.',
  'Choisissez le fichier à déposer (PDF ou image).': 'Elija el archivo que desea enviar (PDF o imagen).',
  'Identifiants incorrects.': 'Datos de acceso incorrectos.', 'E-mail ou mot de passe incorrect.': 'Correo electrónico o contraseña incorrectos.',
  'Trop de tentatives. Réessayez dans 15 minutes.': 'Demasiados intentos. Vuelva a intentarlo dentro de 15 minutos.',
  'Portail client': 'Portal del cliente', Portail: 'Portal', 'L’ensemble de votre relation, en un seul lieu.': 'Toda su relación con nosotros, en un solo lugar.',
  'Prestations, factures, attestations, rapports et échanges avec la direction : votre espace réunit tout, en permanence, en toute confidentialité.':
    'Servicios, facturas, certificados, informes e intercambios con la dirección: su espacio lo reúne todo, de forma permanente y confidencial.',
  'Assistance 24h/24 ·': 'Asistencia 24 h ·', 'vous@institution.org': 'correo@institucion.org', 'Accéder à mon espace': 'Acceder a mi espacio',
  'Adresse e-mail': 'Correo electrónico', 'Mot de passe': 'Contraseña', Connexion: 'Iniciar sesión',
  'Espace réservé aux clients de BDA Security Group.': 'Espacio reservado a los clientes de BDA Security Group.',
  'Première connexion ou mot de passe oublié : contactez votre responsable de mission au': 'Primera conexión o contraseña olvidada: contacte a su responsable de cuenta al',
  'Activer mon espace': 'Activar mi espacio', 'Les deux mots de passe ne sont pas identiques.': 'Las dos contraseñas no coinciden.',
  'Votre espace est activé. Bienvenue.': 'Su espacio está activado. Bienvenido.', 'Identifiant :': 'Usuario:',
  'Choisissez un mot de passe (8 caractères minimum)': 'Elija una contraseña (mínimo 8 caracteres)', 'Confirmez le mot de passe': 'Confirme la contraseña',
  'Choisissez votre mot de passe pour activer votre espace.': 'Elija su contraseña para activar su espacio.',
  'Vous êtes déconnecté. À bientôt.': 'Ha cerrado sesión. Hasta pronto.',
  // structure
  'Menu principal': 'Menú principal', 'Espace de': 'Espacio de', 'Votre interlocuteur': 'Su interlocutor', 'Direction · assistance 24h/24': 'Dirección · asistencia 24 h',
  'Se déconnecter': 'Cerrar sesión', 'Ouvrir le menu': 'Abrir el menú', 'Rapport mensuel': 'Informe mensual', 'Rechercher un document': 'Buscar un documento',
  'Rechercher un document, une facture…': 'Buscar un documento, una factura…', 'Valable jusqu’au': 'Válido hasta el', 'Fermer l’aperçu': 'Cerrar la vista previa',
  'Ouvrir dans un onglet': 'Abrir en una pestaña', 'Rechercher une facture, une attestation, un rapport…': 'Buscar una factura, un certificado, un informe…',
  '↑ ↓ pour choisir': '↑ ↓ para elegir', 'Entrée pour ouvrir': 'Intro para abrir', 'Aller à la page': 'Ir a la página', 'Documents récents': 'Documentos recientes',
  'Aucun résultat. Essayez un numéro de facture, un mois ou un type de document.': 'Sin resultados. Pruebe con un número de factura, un mes o un tipo de documento.',
  'Document transmis à BDA Security Group.': 'Documento enviado a BDA Security Group.',
  'Demande transmise. Vous serez prévenu dès que le document sera disponible.': 'Solicitud enviada. Se le avisará en cuanto el documento esté disponible.',
  // accueil
  'Dirigeant de BDA Security Group': 'Director de BDA Security Group', 'Les dossiers des agents affectés à votre site apparaîtront ici.': 'Los expedientes de los agentes asignados a su sede aparecerán aquí.',
  'En attente d’embauche': 'Pendiente de contratación', 'Prochaine présence de nos agents :': 'Próxima presencia de nuestros agentes:',
  'Vos factures, vos heures de présence et votre équipe, au même endroit.': 'Sus facturas, sus horas de presencia y su equipo, en un mismo lugar.',
  'Aucune heure enregistrée': 'Ninguna hora registrada', 'Reste à régler': 'Pendiente de pago', 'Toutes vos factures sont réglées': 'Todas sus facturas están pagadas',
  'À traiter': 'Por atender', 'Dernières factures': 'Últimas facturas', 'Aucune facture pour l’instant': 'Ninguna factura por el momento',
  'Vos factures apparaîtront ici dès leur émission.': 'Sus facturas aparecerán aquí en cuanto se emitan.', 'Votre chargé de compte': 'Su responsable de cuenta',
  'Votre équipe': 'Su equipo', 'Lui écrire': 'Escribirle', 'Urgence sur site, 24h/24 :': 'Urgencia en sitio, 24 h:', Bonjour: 'Buenos días', Bonsoir: 'Buenas tardes',
  Important: 'Importante', Information: 'Información', Nouveau: 'Nuevo',
  // documents
  'À renouveler bientôt': 'Renovación próxima', 'Expirée — mise à jour en cours': 'Vencido — actualización en curso', 'Sur demande': 'A solicitud',
  'Toutes les factures envoyées': 'Todas las facturas enviadas', 'Documents de l’entreprise': 'Documentos de la empresa', 'Kbis, autorisation CNAPS, assurance': 'Kbis, autorización CNAPS, seguro',
  'Rapports mensuels': 'Informes mensuales', 'Le compte rendu de chaque mois': 'El informe de cada mes', Devis: 'Cotizaciones', 'Devis reçus et signés': 'Cotizaciones recibidas y firmadas',
  Contrats: 'Contratos', 'Contrat de prestation et avenants': 'Contrato de servicio y anexos', Courriers: 'Cartas', 'Courriers de la direction': 'Cartas de la dirección',
  'Pièces échangées': 'Documentos intercambiados', 'Ce que vous nous avez transmis': 'Lo que usted nos ha enviado',
  'Rechercher : numéro de facture, mois, Kbis, assurance…': 'Buscar: número de factura, mes, Kbis, seguro…', 'Sans limite': 'Sin límite', Disponible: 'Disponible',
  'Aucun document trouvé': 'Ningún documento encontrado',
  'Essayez un numéro de facture, un mois (par exemple « octobre ») ou un mot comme « Kbis ».': 'Pruebe con un número de factura, un mes (por ejemplo « octubre ») o una palabra como « Kbis ».',
  'Ce dossier est vide pour l’instant': 'Esta carpeta está vacía por ahora', 'Les plus récents': 'Los más recientes', 'Tous les dossiers': 'Todas las carpetas',
  'Vos documents': 'Sus documentos', 'Choisissez un dossier, ou tapez un mot pour retrouver un document.': 'Elija una carpeta o escriba una palabra para encontrar un documento.',
  'Nous transmettre un document': 'Enviarnos un documento', Document: 'Documento', Date: 'Fecha', Référence: 'Referencia', Rubrique: 'Sección', Taille: 'Tamaño',
  Rechercher: 'Buscar', Recherche: 'Búsqueda', Échap: 'Esc', Pages: 'Páginas', Demandé: 'Solicitado', Demander: 'Solicitar', Résultats: 'Resultados', Dossiers: 'Carpetas',
  Pièce: 'Documento', Validité: 'Validez', État: 'Estado', Statut: 'Estado', Télécharger: 'Descargar', Imprimer: 'Imprimir',
  // factures et devis
  Facture: 'Factura', Montant: 'Importe', 'Montant TTC': 'Importe con IVA', 'Aucune facture pour le moment': 'Ninguna factura por el momento',
  'Dès qu’une facture vous est adressée, elle apparaît ici automatiquement.': 'En cuanto se le envíe una factura, aparecerá aquí automáticamente.',
  'Une question sur une facture': 'Una pregunta sobre una factura', 'Total réglé': 'Total pagado', 'Rien à régler': 'Nada pendiente de pago', 'Toutes les factures': 'Todas las facturas',
  'Devis et accords': 'Cotizaciones y acuerdos', 'Poser une question': 'Hacer una pregunta', 'Télécharger le PDF': 'Descargar el PDF', 'Signer ce devis': 'Firmar esta cotización',
  'Facturé à': 'Facturado a', 'À l’attention de': 'A la atención de', 'Prix unitaire': 'Precio unitario', 'Total HT': 'Total sin IVA', 'Non applicable': 'No aplicable',
  'Net à payer TTC': 'Total a pagar con IVA', 'Net à payer': 'Total a pagar', 'Total TTC': 'Total con IVA', 'Règlement par virement': 'Pago por transferencia', 'Bon pour accord': 'Conforme',
  'Prénom et nom': 'Nombre y apellido', 'Consul, directeur, responsable administratif…': 'Cónsul, director, responsable administrativo…', 'Signer le devis': 'Firmar la cotización',
  'Cochez l’acceptation du devis et des conditions générales de vente.': 'Marque la aceptación de la cotización y de las condiciones generales de venta.', 'Devis signé.': 'Cotización firmada.',
  'Nom du signataire': 'Nombre del firmante', 'Signature électronique, valable comme un accord écrit': 'Firma electrónica, válida como un acuerdo escrito',
  Année: 'Año', Toutes: 'Todas', Facturation: 'Facturación', Émetteur: 'Emisor', Échéance: 'Vencimiento', Période: 'Período', Lieu: 'Lugar', Horaires: 'Horarios',
  Effectif: 'Personal', Désignation: 'Descripción', Quantité: 'Cantidad', Total: 'Total', TVA: 'IVA', Conditions: 'Condiciones', Fonction: 'Cargo', Prestation: 'Servicio',
  'À régler': 'Por pagar', Réglée: 'Pagada', Annulée: 'Anulada', 'En préparation': 'En preparación', 'À signer': 'Por firmar', Accepté: 'Aceptada', Décliné: 'Rechazada',
  Avoir: 'Nota de crédito', 'Extrait Kbis': 'Extracto Kbis (registro mercantil)', 'Autorisation d’exercice CNAPS': 'Autorización de ejercicio CNAPS',
  'Attestation d’assurance RC professionnelle': 'Certificado de seguro de responsabilidad civil profesional', 'Attestation de vigilance URSSAF': 'Certificado de vigilancia URSSAF',
  'Liste des salariés étrangers': 'Lista de empleados extranjeros', 'Attestation de régularité fiscale': 'Certificado de regularidad fiscal', 'Relevé d’identité bancaire': 'Datos bancarios (RIB)',
  'Statuts de la société': 'Estatutos de la sociedad', 'De moins de 3 mois': 'De menos de 3 meses', 'Délivrée par le CNAPS, sans limite de durée': 'Expedida por el CNAPS, sin límite de duración',
  'En cours de validité': 'Vigente', 'À renouveler tous les 6 mois': 'Por renovar cada 6 meses',
  'Obligation de vigilance (art. D8254-2 du Code du travail)': 'Obligación de vigilancia (art. D8254-2 del Código del Trabajo de Francia)',
  'Délivrée par l’administration fiscale': 'Expedida por la administración tributaria', 'Coordonnées de règlement': 'Datos de pago', 'Version à jour': 'Versión actualizada',
  'Contrat de prestation': 'Contrato de servicio', Avenant: 'Anexo', 'Conditions générales': 'Condiciones generales', 'Document contractuel': 'Documento contractual',
  Attestation: 'Certificado', 'Rapport de prestation': 'Informe de servicio', 'Relevé d’heures': 'Relación de horas', Rapport: 'Informe', Courrier: 'Carta',
  'Contrats et avenants': 'Contratos y anexos', 'Attestations et conformité': 'Certificados y conformidad', 'Rapports et relevés': 'Informes y relaciones de horas',
  Planning: 'Planificación',
  // heures de présence
  'votre site': 'su sede', 'Aucune heure pour l’instant': 'Ninguna hora por el momento', 'Les heures apparaîtront ici dès les premières vacations.': 'Las horas aparecerán aquí desde los primeros turnos.',
  'Total du mois': 'Total del mes', 'Jours travaillés': 'Días trabajados', 'Heures faites': 'Horas realizadas', 'Prévues ce mois-ci': 'Previstas este mes', 'Restent à faire': 'Por realizar',
  'd’ici la fin du mois': 'de aquí a fin de mes', 'Rapport du mois': 'Informe del mes', 'Mois facturé': 'Mes facturado', 'Mois en cours': 'Mes en curso', 'Mois terminé': 'Mes terminado',
  'Aucune vacation ce mois-ci': 'Ningún turno este mes', 'Les jours « Prévu » sont à venir : ils peuvent encore changer.': 'Los días « Previsto » están por venir: aún pueden cambiar.',
  'Une question ?': '¿Una pregunta?', Mois: 'Mes', Jour: 'Día', Heures: 'Horas', Agent: 'Agente', Fait: 'Realizado', Prévu: 'Previsto', Note: 'Nota',
  // main courante
  'Présence de l’agent': 'Presencia del agente', 'En poste': 'En servicio', 'Absents sur la liste': 'Ausentes de la lista', 'Noté à la fermeture': 'Anotado al cierre',
  'Sans rendez-vous': 'Sin cita', 'Visites et livraisons': 'Visitas y entregas', 'présence de l’agent': 'presencia del agente', 'absents sur la liste': 'ausentes de la lista',
  'absent sur la liste': 'ausente de la lista', 'Aujourd’hui sur votre site': 'Hoy en su sede',
  'Rien n’est encore noté aujourd’hui. Les lignes apparaissent ici dès que nos agents les inscrivent.': 'Todavía no hay anotaciones hoy. Las líneas aparecen aquí en cuanto nuestros agentes las registran.',
  'Aujourd’hui': 'Hoy', 'Présence prévue': 'Presencia prevista', 'Pas de présence prévue': 'Sin presencia prevista', 'Aucune activité': 'Sin actividad', 'sans RDV': 'sin cita',
  'cumul de la semaine': 'acumulado de la semana', 'Venus sans rendez-vous': 'Llegados sin cita', 'signalés par l’agent': 'reportados por el agente', 'Changer de semaine': 'Cambiar de semana',
  'Semaine précédente': 'Semana anterior', 'Semaine en cours': 'Semana actual', 'Revenir à la semaine en cours': 'Volver a la semana actual', 'Semaine suivante': 'Semana siguiente',
  'Main courante non disponible': 'Minuta no disponible', 'Elle s’affichera ici dès que votre site sera relié.': 'Se mostrará aquí en cuanto su sede esté conectada.',
  'Tenue par nos agents au fil du service ; les pages du cahier papier sont recopiées par la direction.': 'Llevada por nuestros agentes durante el servicio; las páginas del cuaderno en papel son transcritas por la dirección.',
  'Mise à jour automatique.': 'Actualización automática.', Présence: 'Presencia', Incidents: 'Incidentes',
  'Ouverture des portes': 'Apertura de puertas', 'Ouverture au public': 'Apertura al público', 'Fermeture au public': 'Cierre al público', 'Fermeture des portes': 'Cierre de puertas',
  'Ronde faite': 'Ronda realizada', 'Ronde générale': 'Ronda general', 'Arrivée sur site': 'Llegada al sitio', 'Prise de service': 'Inicio de servicio', 'Fin de service': 'Fin de servicio',
  Pause: 'Pausa', 'Reprise de service': 'Reanudación del servicio', 'Mise en place de la salle d’attente': 'Preparación de la sala de espera',
  'Mise en place des chaises de la salle d’attente': 'Colocación de las sillas de la sala de espera', 'Mise en place des chaises et de la salle': 'Colocación de las sillas y de la sala',
  'Mise en place de la salle et des chaises': 'Preparación de la sala y de las sillas', 'Prise de service, attention au public': 'Inicio de servicio, atención al público',
  'Pause déjeuner': 'Pausa de almuerzo', 'Réouverture, attention au public': 'Reapertura, atención al público', 'Fermeture de porte': 'Cierre de puerta',
  'Fermeture de porte, mise en place de la salle d’attente': 'Cierre de puerta, preparación de la sala de espera', 'Fermeture des portes et fin de service': 'Cierre de puertas y fin de servicio',
  'Fermeture de porte, gestion du public en salle': 'Cierre de puerta, gestión del público en la sala', 'Ronde générale sur site : R.A.S.': 'Ronda general en el sitio: sin novedad.',
  'Ronde sur site : R.A.S.': 'Ronda en el sitio: sin novedad.', 'R.A.S.': 'Sin novedad.', 'Ouverture des portes du consulat et attention au public': 'Apertura de las puertas del consulado y atención al público',
  'Ouverture des portes et attention au public': 'Apertura de puertas y atención al público', 'Consulat': 'Consulado', 'Consulat de Colombie': 'Consulado de Colombia',
  'Société ELIS': 'Empresa ELIS', Intrusion: 'Intrusión', 'Vol, dégradation': 'Robo, daños', Agression: 'Agresión', 'Incendie, alarme': 'Incendio, alarma',
  'Secours à personne': 'Auxilio a persona', 'Problème technique': 'Problema técnico', 'Ronde, contrôle': 'Ronda, control', Événement: 'Evento',
  // rapport mensuel
  'Imprimer ou enregistrer en PDF': 'Imprimir o guardar en PDF', 'Compte rendu de prestation': 'Informe de servicio', 'Surveillance humaine et gardiennage': 'Vigilancia humana y custodia',
  'Heures assurées': 'Horas cubiertas', 'Jours de présence': 'Días de presencia', 'Agents mobilisés': 'Agentes movilizados', 'Faits marquants': 'Hechos destacados',
  'Aucun incident à signaler sur la période.': 'Ningún incidente que reportar en el período.', 'Contrôle qualité': 'Control de calidad', 'Équipe affectée': 'Equipo asignado',
  'Carte professionnelle': 'Tarjeta profesional', 'Équipe communiquée sur demande.': 'Equipo comunicado a solicitud.', 'Détail des présences': 'Detalle de presencias',
  'Aucune présence sur la période.': 'Ninguna presencia en el período.', 'Planning en cours de préparation : il vous sera communiqué dans votre espace.': 'Planificación en preparación: se le comunicará en su espacio.',
  'Établi par': 'Elaborado por', 'La direction': 'La dirección', 'Pour la direction de BDA Security Group': 'Por la dirección de BDA Security Group',
  'Document disponible dans votre espace client': 'Documento disponible en su espacio de cliente', Client: 'Cliente', Prestataire: 'Proveedor',
  // équipe et candidats
  'Carte pro valide': 'Tarjeta profesional vigente', 'Carte pro expirée': 'Tarjeta profesional vencida', 'Carte pro non renseignée': 'Tarjeta profesional no indicada', Inactif: 'Inactivo',
  'Dossier en cours': 'Expediente en curso', 'C’est noté : la direction vous contacte pour organiser l’entretien.': 'Anotado: la dirección le contactará para organizar la entrevista.',
  'Votre choix est annulé.': 'Su elección ha sido anulada.', 'Annuler mon choix': 'Anular mi elección', 'Je souhaite rencontrer ce candidat': 'Deseo conocer a este candidato',
  'La direction vous propose ensuite une date d’entretien.': 'Luego la dirección le propondrá una fecha de entrevista.', 'Profil du candidat': 'Perfil del candidato',
  'Présenté par BDA Security Group': 'Presentado por BDA Security Group', 'Profil en cours de rédaction.': 'Perfil en redacción.',
  'Dirigeant de BDA Security Group · présent sur votre site': 'Director de BDA Security Group · presente en su sede',
  'Votre chargé de compte, les personnes affectées à votre site, puis les candidats que nous vous avons présentés.': 'Su responsable de cuenta, las personas asignadas a su sede y los candidatos que le hemos presentado.',
  'Suivi de votre compte': 'Seguimiento de su cuenta', 'Au bureau, à votre service': 'En la oficina, a su servicio', 'Équipe sur site': 'Equipo en sitio', 'Aucun dossier partagé': 'Ningún expediente compartido',
  'Candidats proposés': 'Candidatos propuestos', 'Votre choix': 'Su elección', 'Rencontre souhaitée': 'Entrevista solicitada', Candidat: 'Candidato', Profil: 'Perfil', Nom: 'Nombre', Rôle: 'Cargo',
  'Copies remises par BDA Security Group pour le contrôle de la prestation. Merci de ne pas les diffuser.': 'Copias entregadas por BDA Security Group para el control del servicio. Le rogamos no difundirlas.',
  'Dossier indisponible': 'Expediente no disponible', 'Ce dossier n’est plus partagé avec vous.': 'Este expediente ya no se comparte con usted.', 'Dossier du candidat': 'Expediente del candidato',
  'Dossier de l’agent': 'Expediente del agente', 'Candidat proposé': 'Candidato propuesto', 'Gérant · équipe sur site': 'Gerente · equipo en sitio', Gérant: 'Gerente',
  'Vérifier la carte en ligne': 'Verificar la tarjeta en línea', Dossier: 'Expediente', Habilitations: 'Habilitaciones', Habilitation: 'Habilitación', Qualification: 'Calificación',
  'Candidat présenté par BDA Security Group. Son embauche sera confirmée après l’entretien.': 'Candidato presentado por BDA Security Group. Su contratación se confirmará después de la entrevista.',
  'Documents du dossier': 'Documentos del expediente', 'Ajouté le': 'Añadido el', 'Dossier en cours de constitution': 'Expediente en preparación',
  'Les pièces seront ajoutées ici par la direction.': 'La dirección añadirá aquí los documentos.', 'Carte professionnelle CNAPS': 'Tarjeta profesional CNAPS', 'Non renseignée': 'No indicada',
  'À jour': 'Al día', 'À renouveler': 'Por renovar', 'Sur votre site': 'En su sede', 'Hors poste': 'Fuera de servicio', 'Présent depuis': 'Presente desde', Valide: 'Vigente',
  'Diplôme / titre APS': 'Diploma / título APS', Certification: 'Certificación', 'Agent de sécurité': 'Agente de seguridad', 'Rendez-vous': 'Cita',
  'Responsable des opérations, des ressources humaines et du digital': 'Responsable de operaciones, recursos humanos y digital', 'Chargé de votre compte': 'Responsable de su cuenta',
  'Chargé de votre compte · présent sur votre site': 'Responsable de su cuenta · presente en su sede',
  // messages
  'BDA Security Group — Direction': 'BDA Security Group — Dirección', '· Lu': '· Leído', Vous: 'Usted', Message: 'Mensaje', Envoyer: 'Enviar',
  'Aucun message pour l’instant': 'Ningún mensaje por el momento',
  'Posez une question, demandez un renfort ou un document : la direction vous répond directement ici.': 'Haga una pregunta, solicite un refuerzo o un documento: la dirección le responde directamente aquí.',
  'Votre message à la direction…': 'Su mensaje a la dirección…', 'Votre message': 'Su mensaje', 'Message transmis à la direction.': 'Mensaje enviado a la dirección.',
  'Votre ligne directe avec la direction de BDA Security Group. Joignez un PDF ou une photo si besoin.': 'Su línea directa con la dirección de BDA Security Group. Adjunte un PDF o una foto si lo necesita.',
  'Joindre un fichier': 'Adjuntar un archivo', 'Ctrl + Entrée pour envoyer': 'Ctrl + Intro para enviar', 'Demandes en cours': 'Solicitudes en curso', 'Aucune demande en cours.': 'Ninguna solicitud en curso.',
  'Urgence sur site': 'Urgencia en sitio', 'Pour toute situation urgente, appelez directement la direction, 24h/24.': 'Ante cualquier situación urgente, llame directamente a la dirección, las 24 horas.',
  Relation: 'Relación', Conversation: 'Conversación', Objet: 'Asunto', Reçue: 'Recibida', 'Prise en charge': 'En curso', Faite: 'Realizada', 'Nouveau message': 'Nuevo mensaje',
  // compte
  'Mot de passe modifié.': 'Contraseña modificada.', 'Mot de passe actuel': 'Contraseña actual', 'Nouveau mot de passe (8 caractères minimum)': 'Nueva contraseña (mínimo 8 caracteres)',
  'Modifier le mot de passe': 'Cambiar la contraseña', 'Informations de l’institution': 'Información de la institución', 'Une information à corriger ?': '¿Algún dato que corregir?',
  'En attente de votre signature': 'Pendiente de su firma', 'Signé': 'Firmado', 'Payée': 'Pagada', 'En retard': 'Vencida', 'En attente': 'Pendiente',
  'Écrivez-nous': 'Escríbanos', ', nous la mettons à jour.': ', lo actualizamos.', Institution: 'Institución', Identifiant: 'Usuario', Adresse: 'Dirección', Téléphone: 'Teléfono', Sécurité: 'Seguridad',
}));

const pl = (n, un, plusieurs) => `${n} ${+n !== 1 ? (plusieurs || `${un}s`) : un}`;
// Dates et mois en français dans une phrase → espagnol (« lundi 2 novembre 2026 » → « lunes 2 de noviembre de 2026 »)
function dateEs(s) {
  let t = String(s);
  t = t.replace(/\b(\d{1,2})(?:er)? (janvier|février|mars|avril|mai|juin|juillet|août|septembre|octobre|novembre|décembre)(?: (\d{4}))?/gi,
    (_, j, m, a) => `${j} de ${MOIS_ES[MOIS_FR.indexOf(m.toLowerCase())]}${a ? ` de ${a}` : ''}`);
  t = t.replace(/\b(janvier|février|mars|avril|mai|juin|juillet|août|septembre|octobre|novembre|décembre) (\d{4})\b/gi,
    (_, m, a) => `${MOIS_ES[MOIS_FR.indexOf(m.toLowerCase())]} de ${a}`);
  t = t.replace(/\b(janvier|février|avril|juillet|août|septembre|octobre|novembre|décembre)\b/gi, (m) => MOIS_ES[MOIS_FR.indexOf(m.toLowerCase())]);
  t = t.replace(/\b(dimanche|lundi|mardi|mercredi|jeudi|vendredi|samedi)\b/gi, (j) => JOURS_ES[JOURS_FR.indexOf(j.toLowerCase())]);
  t = t.replace(/ à (\d{1,2}[:h]\d{2})/g, ' a las $1');
  // mois déjà en espagnol (listes du portail traduites) : « 29 noviembre 2026 » → « 29 de noviembre de 2026 »
  t = t.replace(/\b(\d{1,2}) (enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|octubre|noviembre|diciembre)(?: (\d{4}))?\b/g, (_, j, m, a) => `${j} de ${m}${a ? ` de ${a}` : ''}`);
  t = t.replace(/\b(enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|octubre|noviembre|diciembre) (\d{4})\b/gi, '$1 de $2');
  return t.replace(/^(\w)/, (c) => (s[0] === s[0].toUpperCase() ? c.toUpperCase() : c));
}
// Phrases avec des parties variables
const R = (rx, f) => [rx, f];
const REGLES = [
  R(/^(\d+) candidats? · ouvrez une fiche pour choisir$/, (m) => `${pl(m[1], 'candidato')} · abra una ficha para elegir`),
  R(/^(\d+) (candidat|personne|document|facture|jour|heure|agent)s?$/, (m) => pl(m[1], { candidat: 'candidato', personne: 'persona', document: 'documento', facture: 'factura', jour: 'día', heure: 'hora', agent: 'agente' }[m[2]])),
  R(/^(\d+) documents? · cliquez pour ouvrir$/, (m) => `${pl(m[1], 'documento')} · haga clic para abrir`),
  R(/^(\d+) factures? en retard$/, (m) => `${pl(m[1], 'factura')} ${+m[1] > 1 ? 'vencidas' : 'vencida'}`),
  R(/^(\d+) factures? en attente$/, (m) => `${pl(m[1], 'factura')} ${+m[1] > 1 ? 'pendientes' : 'pendiente'}`),
  R(/^(\d+) factures? depuis le début$/, (m) => `${pl(m[1], 'factura')} desde el inicio`),
  R(/^(\d+) jours? faits? · (.+) prévues ce mois-ci$/, (m) => `${pl(m[1], 'día', 'días')} ${+m[1] > 1 ? 'realizados' : 'realizado'} · ${m[2]} previstas este mes`),
  R(/^(\d+) jours? de présence prévus? · soit (.+)$/, (m) => `${pl(m[1], 'día', 'días')} de presencia ${+m[1] > 1 ? 'previstos' : 'previsto'}, es decir ${m[2]}`),
  R(/^(\d+) jours? d’activité$/, (m) => `${pl(m[1], 'día', 'días')} de actividad`),
  R(/^(\d+) % des heures prévues ce mois-ci sont faites$/, '$1 % de las horas previstas este mes ya se han realizado'),
  R(/^(\d+) % du mois effectué$/, '$1 % del mes realizado'),
  R(/^Total : (.+)$/, 'Total: $1'), R(/^Facturé en (\d{4})$/, 'Facturado en $1'), R(/^Toutes les factures \((\d+)\)$/, 'Todas las facturas ($1)'),
  R(/^Télécharger (.+)$/, (m) => `Descargar ${tr(m[1])}`), R(/^Aperçu : (.+)$/, (m) => `Vista previa: ${tr(m[1])}`), R(/^Bienvenue, (.+)$/, 'Bienvenido, $1'),
  R(/^(Bonjour|Bonsoir)(,.*)$/, (m) => `${m[1] === 'Bonjour' ? 'Buenos días' : 'Buenas tardes'}${m[2]}`),
  R(/^(.+) · envoyée le (.+)$/, (m) => `${tr(m[1])} · enviada el ${m[2]}`), R(/^Envoyée le (.+)$/, (m) => `Enviada el ${dateEs(m[1])}`),
  R(/^En poste depuis (.+)$/, 'En servicio desde $1'), R(/^Heures · (.+)$/, (m) => `Horas · ${dateEs(m[1])}`), R(/^Depuis (.+)$/, 'Desde $1'), R(/^reparti à (.+)$/, 'salió a las $1'),
  R(/^Pause de (.+) à (.+)$/, 'Pausa de $1 a $2'), R(/^Pause (.+ – .+)$/, 'Pausa $1'), R(/^Jusqu’au (.+)$/, 'Hasta el $1'), R(/^Expirée le (.+)$/, 'Vencida el $1'),
  R(/^Rencontre souhaitée le (.+)$/, 'Entrevista solicitada el $1'), R(/^Semaine du (.+) au (.+)$/, (m) => `Semana del ${dateEs(m[1])} al ${dateEs(m[2])}`),
  R(/^Signé en ligne le (.+) par (.+)$/, (m) => `Firmado en línea el ${dateEs(m[1])} por ${m[2]}`),
  R(/^Bon pour accord enregistré le (.+)\. La direction de BDA Security Group est prévenue et revient vers vous pour la mise en place\.$/, (m) => `Conformidad registrada el ${dateEs(m[1])}. La dirección de BDA Security Group ha sido avisada y le contactará para la puesta en marcha.`),
  R(/^J’accepte le devis (.+) et les conditions générales de vente de BDA Security Group\.$/, 'Acepto la cotización $1 y las condiciones generales de venta de BDA Security Group.'),
  R(/^N° (.+)$/, 'N.º $1'), R(/^TVA \((.+) %\)$/, 'IVA ($1 %)'), R(/^Acompte à la commande \((.+) %\)$/, 'Anticipo al pedido ($1 %)'),
  R(/^Facture (.+)$/, 'Factura $1'), R(/^Devis (\S+)$/, 'Cotización $1'), R(/^(.+) : à venir$/, (m) => `${dateEs(m[1])}: por venir`),
  R(/^Les heures de nos agents sur votre site \((.+)\), mois par mois\.$/, 'Las horas de nuestros agentes en su sede ($1), mes a mes.'),
  R(/^jusqu’à aujourd’hui · (.+)$/, (m) => `hasta hoy · ${tr(m[1])}`), R(/^Heures reprises du relevé joint à la facture (.+)\.$/, 'Horas tomadas de la relación adjunta a la factura $1.'),
  R(/^Total · (.+)$/, (m) => `Total · ${tr(m[1])}`), R(/^Candidat en attente d’embauche · (.+)$/, 'Candidato pendiente de contratación · $1'), R(/^Dossier de (.+)$/, 'Expediente de $1'),
  R(/^Toutes les factures adressées à (.+)\. Cliquez sur une facture pour l’ouvrir ou la télécharger\.$/, (m) => `Todas las facturas dirigidas a ${dateEs(m[1]).replace(/ depuis /, ' desde ').replace(/ en (\d{4})/, ' en $1')}. Haga clic en una factura para abrirla o descargarla.`),
  R(/^(.+) : une question, un changement de planning, un document, c’est lui qui s’en occupe\.$/, (m) => `${tr(m[1])}: una pregunta, un cambio de horario, un documento: él se encarga.`),
  R(/^Le rapport mensuel de prestation (.+) est disponible$/, (m) => `El informe mensual de servicio ${dateEs(m[1])} está disponible`),
  R(/^Rapport mensuel · (.+)$/, (m) => `Informe mensual · ${dateEs(m[1])}`), R(/^Rapport (de .+)$/, (m) => `Informe ${dateEs(m[1])}`),
  // 18 absents sur la liste · 5 personnes sans rendez-vous
  R(/^(\d+) absents? sur la liste( · (\d+) personnes? sans rendez-vous)?$/, (m) => `${m[1]} ${+m[1] > 1 ? 'ausentes' : 'ausente'} de la lista${m[2] ? ` · ${pl(m[3], 'persona')} sin cita` : ''}`),
  R(/^Aucun absent sur la liste( · (\d+) personnes? sans rendez-vous)?$/, (m) => `Ningún ausente en la lista${m[1] ? ` · ${pl(m[2], 'persona')} sin cita` : ''}`),
];
// Un texte : dictionnaire, puis règles, puis morceaux séparés par « · », puis une date seule
function tr(texte) {
  const s = String(texte);
  if (ES.has(s)) return ES.get(s);
  for (const [rx, f] of REGLES) { const m = s.match(rx); if (m) return typeof f === 'function' ? f(m) : s.replace(rx, f); }
  if (s.includes(' | ')) { const t = s.split(' | ').map((p) => (ES.has(p) ? ES.get(p) : p)).join(' | '); if (t !== s) return t; }
  if (s.includes(' · ')) { const parts = s.split(' · '); const t = parts.map((p) => (ES.has(p) ? ES.get(p) : dateEs(p))); if (t.join(' · ') !== s) return t.join(' · '); }
  if (/(janvier|février|mars|avril|mai|juin|juillet|août|septembre|octobre|novembre|décembre|lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche|\d (enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|octubre|noviembre|diciembre))/i.test(s)
    && s.length < 60 && !/[.!?]$/.test(s)) return dateEs(s);
  return s;
}
function traduireTexte(t) {
  const brut = t.trim();
  if (!brut || !/[A-Za-zÀ-ÿ]/.test(brut)) return t;
  const es = tr(brut);
  return es === brut ? t : t.replace(brut, es);
}
const ATTRIBUTS = ['placeholder', 'aria-label', 'title', 'alt'];
const ignorer = (el) => el.closest && el.closest('.msg p, script, style, .no-trad');
function traduireNoeud(n) {
  if (!n) return;
  if (n.nodeType === 3) {
    if (n.parentElement && (ignorer(n.parentElement) || n.parentElement.tagName === 'TEXTAREA')) return;
    const v = traduireTexte(n.data);
    if (v !== n.data) n.data = v;
    return;
  }
  if (n.nodeType !== 1 || ignorer(n)) return;
  for (const a of ATTRIBUTS) if (n.hasAttribute(a)) { const v = traduireTexte(n.getAttribute(a)); if (v !== n.getAttribute(a)) n.setAttribute(a, v); }
  const w = document.createTreeWalker(n, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
  let x = w.nextNode();
  while (x) {
    if (x.nodeType === 3) traduireNoeud(x);
    else if (!ignorer(x)) for (const a of ATTRIBUTS) if (x.hasAttribute(a)) { const v = traduireTexte(x.getAttribute(a)); if (v !== x.getAttribute(a)) x.setAttribute(a, v); }
    x = w.nextNode();
  }
}

let installe = false;
// Active l'espagnol : listes de mois et de jours du portail, puis traduction de tout ce qui s'affiche
export function installer({ MOIS, MOIS_COURTS, JOURS } = {}) {
  if (installe) return;
  installe = true;
  if (MOIS) MOIS.splice(0, MOIS.length, ...MOIS_ES);
  if (MOIS_COURTS) MOIS_COURTS.splice(0, MOIS_COURTS.length, ...MOIS_COURTS_ES);
  if (JOURS) JOURS.splice(0, JOURS.length, ...JOURS_ES);
  document.documentElement.lang = 'es';
  traduireNoeud(document.body);
  document.title = traduireTexte(document.title);
  new MutationObserver((muts) => {
    for (const m of muts) {
      if (m.type === 'characterData') traduireNoeud(m.target);
      else if (m.type === 'attributes') traduireNoeud(m.target);
      else m.addedNodes.forEach(traduireNoeud);
    }
    const t = traduireTexte(document.title);
    if (t !== document.title) document.title = t;
  }).observe(document.documentElement, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRIBUTS });
}
export const traduire = tr;
