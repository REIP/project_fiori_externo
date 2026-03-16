sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageBox",
    "../model/models"
], (Controller, MessageBox, models) => {
    "use strict";

    return Controller.extend("com.projectfioriexterno.controller.View1", {
        onInit() {
            this.getView().setModel(models.createCategoryModel(), "categoryModel");
        },
        onMostrarProducto: function(oEvent){
            try {
                var oSource = oEvent.getSource();
                var sValue = oSource.getValue();
                MessageBox.success(sValue);
            } catch (error) {
                console.log(error);
            }
        },
        onCreateCategory: function (oEvent) {
            try {
                var oModel = this.getView().getModel();
                var oModelCategory = this.getView().getModel("categoryModel");
                var oDataEnviar = oModelCategory.getData();

                var oCreateJSON = {
                    ID: oDataEnviar.ID,
                    Name: oDataEnviar.Name
                }


                oModel.create("/Categories", oCreateJSON, {
                    headers: {
                        "Content-ID": "1"
                    },
                    success: function (result) {
                        oModel.refresh();
                        this.getView().setModel(models.createCategoryModel(), "categoryModel");
                        MessageBox.success("Creado.");
                    }.bind(this),
                    error: function (error) {
                        MessageBox.error("Error al crear.");
                    }.bind(this)
                });


            } catch (error) {

            }
        },
        onDelete: function (oEvent) {
                try {
                    var oParameter = oEvent.getParameters("listItem");
                    var oModel = this.getView().getModel();
                    var oItemJSON = oParameter.listItem.getBindingContext().getObject();
                    oModel.remove(`/Categories(${oItemJSON.ID})`, {
                        headers: {
                            "Content-ID": "1"
                        },
                        success: function (result) {
                            oModel.refresh();
                           
                            MessageBox.success("Eliminado.");
                        }.bind(this),
                        error: function (error) {
                            MessageBox.success("Error al eliminar.");
                        }.bind(this)
                    });


                } catch (error) {
                    MessageBox.success(error.message);
                }
            },
            onUpdateCategory: function (oEvent) {
                try {
                    var oModel = this.getView().getModel();
                    var oModelCategory = this.getView().getModel("categoryModel");
                    var oDataEnviar = oModelCategory.getData();


                    var oUpdateJSON = {
                        ID: oDataEnviar.ID,
                        Name: oDataEnviar.Name
                    }


                    oModel.update(`/Categories(${oDataEnviar.ID})`, oUpdateJSON, {
                        headers: {
                            "Content-ID": "1"
                        },
                        success: function (result) {
                            oModel.refresh();
                            this.getView().setModel(models.createCategoryModel(), "categoryModel");
                            MessageBox.success("Actualizado.");
                        }.bind(this),
                        error: function (error) {
                            MessageBox.success("Error al actualizar.");
                        }.bind(this)
                    });


                } catch (error) {


                }
            }
    });
});