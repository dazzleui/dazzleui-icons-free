const {createElement}=require("react");
const {LinearDevicesGamingPad}=require("../icons/LinearDevicesGamingPad.cjs");
const styles={linear:LinearDevicesGamingPad};
function GamingPad({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.GamingPad=GamingPad;
