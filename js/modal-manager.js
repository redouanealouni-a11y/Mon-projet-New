/**
 * ============================================================================
 * GESTIONNAIRE DE MODALS ROBUSTE ET DÉFENSIF
 * ============================================================================
 * 
 * Ce fichier gère UNIQUEMENT l'ouverture et fermeture des modals.
 * Il est isolé pour éviter tout conflit avec le reste du code.
 * 
 * AVANTAGES:
 * - Définition immédiate et export instantané de chaque fonction
 * - Protection contre les erreurs dans d'autres parties du code
 * - Logs détaillés pour le débogage
 * - Gestion d'erreurs robuste
 * 
 * @author MiniMax Agent
 * @version 2.0 - Architecture défensive
 */

(function() {
    'use strict';
    
    console.log('🚀 ========================================');
    console.log('🚀 DÉMARRAGE MODAL MANAGER v2.0');
    console.log('🚀 ========================================');

    /**
     * Ferme toutes les modales pour éviter les conflits
     */
    function closeAllModals() {
        const modalIds = [
            'transactionModal',
            'transferModal',
            'tiersModal',
            'accountModal',
            'caisseOperationModal'
        ];
        
        console.log('🔄 Fermeture de toutes les modales...');
        
        modalIds.forEach(modalId => {
            try {
                const modal = document.getElementById(modalId);
                if (modal) {
                    modal.style.display = 'none';
                    console.log(`  ✓ ${modalId} fermée`);
                } else {
                    console.warn(`  ⚠ ${modalId} non trouvée`);
                }
            } catch (error) {
                console.error(`  ❌ Erreur fermeture ${modalId}:`, error);
            }
        });
    }
    
    // EXPORT IMMÉDIAT
    window.closeAllModals = closeAllModals;
    console.log('✅ closeAllModals exportée');

    /**
     * Ouvre la modal de nouvelle transaction
     */
    function openTransactionModal() {
        console.log('💰 ========================================');
        console.log('💰 OUVERTURE MODAL TRANSACTION');
        console.log('💰 ========================================');
        
        try {
            // Fermer toutes les autres modales
            closeAllModals();
            
            // Réinitialiser l'ID d'édition
            if (typeof window.editingId !== 'undefined') {
                window.editingId = null;
            }
            
            // Réinitialiser le formulaire
            const form = document.getElementById('transactionForm');
            if (form) {
                form.reset();
                console.log('  ✓ Formulaire réinitialisé');
            } else {
                console.warn('  ⚠ Formulaire non trouvé');
            }
            
            // Mettre à jour le titre
            const title = document.querySelector('#transaction-modal-title');
            if (title) {
                title.textContent = 'Nouvelle Transaction';
                console.log('  ✓ Titre défini');
            }
            
            // Définir la date du jour
            const dateField = document.getElementById('transaction-date');
            if (dateField) {
                const today = new Date().toISOString().split('T')[0];
                dateField.value = today;
                console.log('  ✓ Date définie:', today);
            }
            
            // Afficher la modal
            const modal = document.getElementById('transactionModal');
            if (modal) {
                modal.style.display = 'block';
                console.log('  ✅ Modal affichée');
            } else {
                console.error('  ❌ Modal transactionModal non trouvée!');
                alert('Erreur: Modal de transaction non trouvée dans le DOM');
                return false;
            }
            
            console.log('✅ Ouverture réussie!');
            return true;
            
        } catch (error) {
            console.error('❌ ERREUR ouverture transaction:', error);
            alert('Erreur lors de l\'ouverture de la modal: ' + error.message);
            return false;
        }
    }
    
    // EXPORT IMMÉDIAT
    window.openTransactionModal = openTransactionModal;
    console.log('✅ openTransactionModal exportée');

    /**
     * Ouvre la modal de virement
     */
    function openTransferModal() {
        console.log('💸 ========================================');
        console.log('💸 OUVERTURE MODAL VIREMENT');
        console.log('💸 ========================================');
        
        try {
            // Fermer toutes les autres modales
            closeAllModals();
            
            // Mettre à jour les listes de comptes
            if (typeof window.updateAccountSelects === 'function') {
                window.updateAccountSelects();
                console.log('  ✓ Listes de comptes mises à jour');
            }
            
            // Afficher la modal
            const modal = document.getElementById('transferModal');
            if (modal) {
                modal.style.display = 'block';
                console.log('  ✅ Modal affichée');
            } else {
                console.error('  ❌ Modal transferModal non trouvée!');
                alert('Erreur: Modal de virement non trouvée dans le DOM');
                return false;
            }
            
            console.log('✅ Ouverture réussie!');
            return true;
            
        } catch (error) {
            console.error('❌ ERREUR ouverture virement:', error);
            alert('Erreur lors de l\'ouverture de la modal: ' + error.message);
            return false;
        }
    }
    
    // EXPORT IMMÉDIAT
    window.openTransferModal = openTransferModal;
    console.log('✅ openTransferModal exportée');

    /**
     * Ouvre la modal de gestion des tiers
     * @param {string} type - Type de tiers: 'client' ou 'fournisseur'
     */
    function openTiersModal(type) {
        console.log('👥 ========================================');
        console.log('👥 OUVERTURE MODAL TIERS - TYPE:', type);
        console.log('👥 ========================================');
        
        try {
            // Validation du type
            if (!type || (type !== 'client' && type !== 'fournisseur')) {
                console.error('  ❌ Type invalide:', type);
                alert('Type de tiers invalide');
                return false;
            }
            
            // Fermer toutes les autres modales
            closeAllModals();
            
            // Définir le type de tiers
            if (typeof window.currentTiersType !== 'undefined') {
                window.currentTiersType = type;
                console.log('  ✓ Type défini:', type);
            }
            
            // Réinitialiser l'ID d'édition
            if (typeof window.editingId !== 'undefined') {
                window.editingId = null;
            }
            
            // Définir le titre
            const titles = {
                client: 'Nouveau Client',
                fournisseur: 'Nouveau Fournisseur'
            };
            
            const title = document.getElementById('tiersModalTitle');
            if (title) {
                title.textContent = titles[type];
                console.log('  ✓ Titre défini:', titles[type]);
            }
            
            // Réinitialiser le formulaire
            const form = document.getElementById('tiersForm');
            if (form) {
                form.reset();
                console.log('  ✓ Formulaire réinitialisé');
            }
            
            // Basculer vers l'onglet identité
            if (typeof window.switchTiersTab === 'function') {
                window.switchTiersTab('identite');
                console.log('  ✓ Onglet identité activé');
            }
            
            // Afficher la modal
            const modal = document.getElementById('tiersModal');
            if (modal) {
                modal.style.display = 'block';
                console.log('  ✅ Modal affichée');
            } else {
                console.error('  ❌ Modal tiersModal non trouvée!');
                alert('Erreur: Modal des tiers non trouvée dans le DOM');
                return false;
            }
            
            console.log('✅ Ouverture réussie!');
            return true;
            
        } catch (error) {
            console.error('❌ ERREUR ouverture tiers:', error);
            alert('Erreur lors de l\'ouverture de la modal: ' + error.message);
            return false;
        }
    }
    
    // EXPORT IMMÉDIAT
    window.openTiersModal = openTiersModal;
    console.log('✅ openTiersModal exportée');

    /**
     * Ouvre la modal de gestion de compte
     * @param {string} type - Type de compte: 'caisse' ou 'banque'
     */
    function openAccountModal(type) {
        console.log('🏦 ========================================');
        console.log('🏦 OUVERTURE MODAL COMPTE - TYPE:', type);
        console.log('🏦 ========================================');
        
        try {
            // Validation du type
            if (!type || (type !== 'caisse' && type !== 'banque')) {
                console.error('  ❌ Type invalide:', type);
                alert('Type de compte invalide');
                return false;
            }
            
            // Fermer toutes les autres modales
            closeAllModals();
            
            // Définir le type de compte
            if (typeof window.currentAccountType !== 'undefined') {
                window.currentAccountType = type;
                console.log('  ✓ Type défini:', type);
            }
            
            // Réinitialiser l'ID d'édition
            if (typeof window.editingId !== 'undefined') {
                window.editingId = null;
            }
            
            // Définir le titre
            const titles = {
                caisse: 'Nouvelle Caisse',
                banque: 'Nouveau Compte Bancaire'
            };
            
            const title = document.getElementById('accountModalTitle');
            if (title) {
                title.textContent = titles[type];
                console.log('  ✓ Titre défini:', titles[type]);
            }
            
            // Réinitialiser le formulaire
            const form = document.getElementById('accountForm');
            if (form) {
                form.reset();
                console.log('  ✓ Formulaire réinitialisé');
            }
            
            // Afficher/masquer le champ banque
            const bankField = document.getElementById('bank-field');
            if (bankField) {
                bankField.style.display = type === 'banque' ? 'block' : 'none';
                console.log('  ✓ Champ banque:', type === 'banque' ? 'visible' : 'masqué');
            }
            
            // Afficher la modal
            const modal = document.getElementById('accountModal');
            if (modal) {
                modal.style.display = 'block';
                console.log('  ✅ Modal affichée');
            } else {
                console.error('  ❌ Modal accountModal non trouvée!');
                alert('Erreur: Modal de compte non trouvée dans le DOM');
                return false;
            }
            
            console.log('✅ Ouverture réussie!');
            return true;
            
        } catch (error) {
            console.error('❌ ERREUR ouverture compte:', error);
            alert('Erreur lors de l\'ouverture de la modal: ' + error.message);
            return false;
        }
    }
    
    // EXPORT IMMÉDIAT
    window.openAccountModal = openAccountModal;
    console.log('✅ openAccountModal exportée');

    /**
     * Ouvre la modal d'opération de caisse
     */
    function openCaisseOperationModal() {
        console.log('💵 ========================================');
        console.log('💵 OUVERTURE MODAL OPÉRATION CAISSE');
        console.log('💵 ========================================');
        
        try {
            // Fermer toutes les autres modales
            closeAllModals();
            
            // Réinitialiser l'ID d'édition
            if (typeof window.editingId !== 'undefined') {
                window.editingId = null;
            }
            
            // Réinitialiser le formulaire
            const form = document.getElementById('caisseOperationForm');
            if (form) {
                form.reset();
                console.log('  ✓ Formulaire réinitialisé');
            }
            
            // Définir la date du jour
            const dateField = document.getElementById('caisse-operation-date');
            if (dateField) {
                const today = new Date().toISOString().split('T')[0];
                dateField.value = today;
                console.log('  ✓ Date définie:', today);
            }
            
            // Mettre à jour les listes
            if (typeof window.updateAccountSelects === 'function') {
                window.updateAccountSelects();
                console.log('  ✓ Listes de comptes mises à jour');
            }
            
            if (typeof window.updateTiersSelects === 'function') {
                window.updateTiersSelects();
                console.log('  ✓ Listes de tiers mises à jour');
            }
            
            if (typeof window.updateCategorySelects === 'function') {
                window.updateCategorySelects();
                console.log('  ✓ Listes de catégories mises à jour');
            }
            
            // Afficher la modal
            const modal = document.getElementById('caisseOperationModal');
            if (modal) {
                modal.style.display = 'block';
                console.log('  ✅ Modal affichée');
            } else {
                console.error('  ❌ Modal caisseOperationModal non trouvée!');
                alert('Erreur: Modal d\'opération de caisse non trouvée dans le DOM');
                return false;
            }
            
            console.log('✅ Ouverture réussie!');
            return true;
            
        } catch (error) {
            console.error('❌ ERREUR ouverture opération caisse:', error);
            alert('Erreur lors de l\'ouverture de la modal: ' + error.message);
            return false;
        }
    }
    
    // EXPORT IMMÉDIAT
    window.openCaisseOperationModal = openCaisseOperationModal;
    console.log('✅ openCaisseOperationModal exportée');

    // ========================================
    // VÉRIFICATION FINALE
    // ========================================
    
    console.log('\n🔍 ========================================');
    console.log('🔍 VÉRIFICATION DES EXPORTS');
    console.log('🔍 ========================================');
    
    const requiredFunctions = [
        'closeAllModals',
        'openTransactionModal',
        'openTransferModal',
        'openTiersModal',
        'openAccountModal',
        'openCaisseOperationModal'
    ];
    
    let allExported = true;
    requiredFunctions.forEach(funcName => {
        const exists = typeof window[funcName] === 'function';
        const status = exists ? '✅' : '❌';
        console.log(`${status} ${funcName}: ${typeof window[funcName]}`);
        if (!exists) allExported = false;
    });
    
    if (allExported) {
        console.log('\n✅ ========================================');
        console.log('✅ MODAL MANAGER CHARGÉ AVEC SUCCÈS');
        console.log('✅ Toutes les fonctions sont exportées');
        console.log('✅ ========================================\n');
    } else {
        console.error('\n❌ ========================================');
        console.error('❌ ERREUR: Certaines fonctions manquent');
        console.error('❌ ========================================\n');
    }
    
})();
