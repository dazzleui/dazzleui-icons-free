const {createElement}=require("react");
const {LinearSecurityShieldSlash}=require("../icons/LinearSecurityShieldSlash.cjs");
const styles={linear:LinearSecurityShieldSlash};
function ShieldSlash({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ShieldSlash=ShieldSlash;
