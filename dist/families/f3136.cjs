const {createElement}=require("react");
const {LinearSecurityFileShieldAlt}=require("../icons/LinearSecurityFileShieldAlt.cjs");
const styles={linear:LinearSecurityFileShieldAlt};
function FileShieldAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.FileShieldAlt=FileShieldAlt;
