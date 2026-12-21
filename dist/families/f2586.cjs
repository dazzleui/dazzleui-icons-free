const {createElement}=require("react");
const {LinearEnergyCloudExclamation}=require("../icons/LinearEnergyCloudExclamation.cjs");
const styles={linear:LinearEnergyCloudExclamation};
function CloudExclamation({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.CloudExclamation=CloudExclamation;
