const {createElement}=require("react");
const {LinearSecurityBug}=require("../icons/LinearSecurityBug.cjs");
const styles={linear:LinearSecurityBug};
function Bug({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Bug=Bug;
