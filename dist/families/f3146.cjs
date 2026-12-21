const {createElement}=require("react");
const {LinearSecurityLightEmergency}=require("../icons/LinearSecurityLightEmergency.cjs");
const styles={linear:LinearSecurityLightEmergency};
function LightEmergency({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.LightEmergency=LightEmergency;
