const {createElement}=require("react");
const {LinearSecurityShieldPlus}=require("../icons/LinearSecurityShieldPlus.cjs");
const styles={linear:LinearSecurityShieldPlus};
function ShieldPlus({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ShieldPlus=ShieldPlus;
