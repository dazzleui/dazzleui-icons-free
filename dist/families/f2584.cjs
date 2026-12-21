const {createElement}=require("react");
const {LinearEnergyCloudArrowUp}=require("../icons/LinearEnergyCloudArrowUp.cjs");
const styles={linear:LinearEnergyCloudArrowUp};
function CloudArrowUp({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.CloudArrowUp=CloudArrowUp;
