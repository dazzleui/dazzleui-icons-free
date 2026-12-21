const {createElement}=require("react");
const {LinearSecurityShieldAlt1}=require("../icons/LinearSecurityShieldAlt1.cjs");
const styles={linear:LinearSecurityShieldAlt1};
function ShieldAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ShieldAlt1=ShieldAlt1;
