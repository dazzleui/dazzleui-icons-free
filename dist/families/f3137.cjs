const {createElement}=require("react");
const {LinearSecurityFileShield}=require("../icons/LinearSecurityFileShield.cjs");
const styles={linear:LinearSecurityFileShield};
function FileShield({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.FileShield=FileShield;
