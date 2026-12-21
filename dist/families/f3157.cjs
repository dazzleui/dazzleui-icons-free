const {createElement}=require("react");
const {LinearSecurityShieldKeyhole}=require("../icons/LinearSecurityShieldKeyhole.cjs");
const styles={linear:LinearSecurityShieldKeyhole};
function ShieldKeyhole({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ShieldKeyhole=ShieldKeyhole;
