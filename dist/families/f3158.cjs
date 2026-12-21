const {createElement}=require("react");
const {LinearSecurityShieldMinus}=require("../icons/LinearSecurityShieldMinus.cjs");
const styles={linear:LinearSecurityShieldMinus};
function ShieldMinus({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ShieldMinus=ShieldMinus;
