// External dependencies
const express = require('express');
const router = express.Router();


//
// ALL PAGES
//
router.use((req, res, next) => {

    console.log('ALL PAGES USE');

    // Convert certain variables to locals and delete them after use
    const vars = ['pageUpdated','pageCreated','pageDeleted','updatedOrCreated','editOrCreate','pageID'];

    vars.forEach( function( thisVar ){
        res.locals[thisVar] = req.session.data[thisVar];
        delete req.session.data[thisVar];
    });

    next();

});

//
// REPORT / EDIT (GET)
//
router.get( /report\/edit/, ( req, res ) => {

    // Make sure we're signed in
    if( req.session.data.signedIn !== 'yes' ){
        req.session.data.signedIn = 'yes';
    }

    // Clear variables if creating new page
    if( !req.session.data.id && !req.session.data.tag ){
        
        const fields = [
            'dataProductStatus',
            'dataProductID',
            'dataProductName',
            'dataProductPublicationDate',
            'dataProductDescription',
            'dataProductOverview',
            'dataProductRoles',
            'dataProductDashboardLink',
            'oracleDashboardLink',
            'dataProductCategories',
            'dataProductPrescribingRoles',
            'dataProductDentalRoles',
            'dataProductOphthalmicRoles',
            'dataProductMODRoles',
            'dataProductHOTRoles'
        ];
        fields.forEach( function( field ){
            delete req.session.data[field];
        } );

    }

    res.render( req.originalUrl.split('?')[0].replace(/^\//, '') + '.html', {
        data: req.session.data
    });

});

//
// REPORT / EDIT (POST)
//
router.post( /report\/edit/, (req, res) => {

    const id = req.session.data.id || '';
    const tag = req.session.data.tag || '';
    const updatedOrCreated = ( res.locals.updatedOrCreated ) ? res.locals.updatedOrCreated : 'updated';

    let extra = '';
    if( updatedOrCreated === 'created' ){
        extra = '&pageCreated=true';
    } else {
        extra = '&pageUpdated=true';
    }

    const destination = '../../view?id=' + id + '&tag=' + tag + extra;

    res.redirect( destination );

});

//
// LIST / EDIT (POST)
//
router.post( /list\/edit/, (req, res) => {

    console.log( 'LIST/EDIT (POST)' );

    const updatedOrCreated = ( res.locals.updatedOrCreated ) ? res.locals.updatedOrCreated : 'updated';

    let extra = '';
    if( updatedOrCreated === 'created' ){
        extra = '?pageCreated=true';
    } else {
        extra = '?pageUpdated=true';
    }

    const destination = ( req.session.data.pageID === '1' ) ? '../../' + extra : '../../example-list-page' + extra ;

    res.redirect( destination );

});


//
// LIST / EDIT (GET)
//
router.get( /list\/edit/, (req, res) => {

    console.log( 'LIST/EDIT (GET)' );

     // Make sure we're signed in
    if( req.session.data.signedIn !== 'yes' ){
        req.session.data.signedIn = 'yes';
    }

    // Clear variables if creating new page
    if( res.locals.editOrCreate && res.locals.editOrCreate !== 'edit' ){
        
        const fields = [
            'listShowOnParent',
            'listPageSlug',
            'listStatus',
            'listName',
            'listDescription',
            'listRightColumn',
            'listAfterList'
        ];
        fields.forEach( function( field ){
            delete req.session.data[field];
        } );

    }

    res.render( req.originalUrl.split('?')[0].replace(/^\//, '') + '.html', {
        data: req.session.data
    });

});


//
// CONTENT / EDIT (POST)
//
router.post( /content\/edit/, (req, res) => {

    console.log( 'CONTENT/EDIT (POST)' );

    const updatedOrCreated = ( res.locals.updatedOrCreated ) ? res.locals.updatedOrCreated : 'updated';

    let extra = '';
    if( updatedOrCreated === 'created' ){
        extra = '?pageCreated=true';
    } else {
        extra = '?pageUpdated=true';
    }

    const destination = '../../example-content-page' + extra;

    res.redirect( destination );

});


//
// CONTENT / EDIT (GET)
//
router.get( /content\/edit/, (req, res) => {

    console.log( 'CONTENT/EDIT (GET)' );

     // Make sure we're signed in
    if( req.session.data.signedIn !== 'yes' ){
        req.session.data.signedIn = 'yes';
    }

    // Clear variables if creating new page
    if( res.locals.editOrCreate && res.locals.editOrCreate !== 'edit' ){
        
        const fields = [
            'contentShowOnParent',
            'contentPageSlug',
            'contentStatus',
            'contentName',
            'contentDescription',
            'contentRightColumn',
            'contentContent'
        ];
        fields.forEach( function( field ){
            delete req.session.data[field];
        } );

    }

    res.render( req.originalUrl.split('?')[0].replace(/^\//, '') + '.html', {
        data: req.session.data
    });

});


//
// BROWSE (POST)
//
router.post( /browse/, (req, res) => {

    if( !Array.isArray(req.session.data.searchTerms) ){
        req.session.data.searchTerms = [];
    }

    if( req.session.data.searchTerm ){

        const searchTerm = req.session.data.searchTerm.split(',');
        searchTerm.forEach(function( st ){

            st = st.trim();

            if( st && req.session.data.searchTerms.indexOf( st ) === -1 ){
                req.session.data.searchTerms.push( st );
            }

        });
        
    }
  
    delete req.session.data.searchTerm;

    res.redirect('browse');

});

//
// BROWSE (GET)
//
router.get( /browse/, (req, res) => {

    if( req.session.data.removeTerms && req.session.data.searchTerms ){

        if( req.session.data.removeTerms === 'allTerms' ){
            delete req.session.data.searchTerms;
        } else {
            req.session.data.searchTerms.splice( req.session.data.searchTerms.indexOf( req.session.data.removeTerms ), 1);
        }

        delete req.session.data.removeTerms;

    }

    res.render( req.originalUrl.split('?')[0].replace(/^\//, ''), { data: req.session.data } );

});


//
// ENTRA SCREENS
//
router.post(/enter-username/, (req, res) => {
    res.redirect('enter-password');
});

router.post(/enter-password/, (req, res) => {
    res.redirect('enter-code');
});

router.post(/enter-code/, (req, res) => {
    req.session.data.signedIn = 'yes';
    res.redirect( req.session.data.returnURL || '../../' );
});



module.exports = router;