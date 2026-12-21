const {createElement}=require("react");
const {LinearEnergyCloudCheck}=require("../icons/LinearEnergyCloudCheck.cjs");
const styles={linear:LinearEnergyCloudCheck};
function CloudCheck({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.CloudCheck=CloudCheck;
