const {createElement}=require("react");
const {LinearSecurityShield}=require("../icons/LinearSecurityShield.cjs");
const styles={linear:LinearSecurityShield};
function Shield({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Shield=Shield;
