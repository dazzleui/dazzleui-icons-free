const {createElement}=require("react");
const {LinearDevicesWeight}=require("../icons/LinearDevicesWeight.cjs");
const styles={linear:LinearDevicesWeight};
function Weight({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Weight=Weight;
