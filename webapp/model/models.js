sap.ui.define([
    "sap/ui/model/json/JSONModel",
    "sap/ui/Device"
], 
function (JSONModel, Device) {
    "use strict";

    return {
        /**
         * Provides runtime information for the device the UI5 app is running on as a JSONModel.
         * @returns {sap.ui.model.json.JSONModel} The device model.
         */
        createDeviceModel: function () {
            var oModel = new JSONModel(Device);
            oModel.setDefaultBindingMode("OneWay");
            return oModel;
        },
        createCategoryModel: function () {
            var json ={
            ID:"",
            Name:""
            }
            var oModel = new JSONModel(json);
            oModel.setDefaultBindingMode("TwoWay");
            return oModel;
        }
    };

});