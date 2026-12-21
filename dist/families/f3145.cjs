const {createElement}=require("react");
const {LinearSecurityLightEmergencyOn}=require("../icons/LinearSecurityLightEmergencyOn.cjs");
const styles={linear:LinearSecurityLightEmergencyOn};
function LightEmergencyOn({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.LightEmergencyOn=LightEmergencyOn;
