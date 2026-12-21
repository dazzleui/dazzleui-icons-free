const {createElement}=require("react");
const {LinearSecurityShieldAlt}=require("../icons/LinearSecurityShieldAlt.cjs");
const styles={linear:LinearSecurityShieldAlt};
function ShieldAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ShieldAlt=ShieldAlt;
