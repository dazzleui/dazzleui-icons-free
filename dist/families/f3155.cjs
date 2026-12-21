const {createElement}=require("react");
const {LinearSecurityShieldExclamation}=require("../icons/LinearSecurityShieldExclamation.cjs");
const styles={linear:LinearSecurityShieldExclamation};
function ShieldExclamation({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ShieldExclamation=ShieldExclamation;
