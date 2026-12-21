const {createElement}=require("react");
const {LinearDevicesGamingPadAlt}=require("../icons/LinearDevicesGamingPadAlt.cjs");
const styles={linear:LinearDevicesGamingPadAlt};
function GamingPadAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.GamingPadAlt=GamingPadAlt;
