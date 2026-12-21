const {createElement}=require("react");
const {LinearSecurityBan}=require("../icons/LinearSecurityBan.cjs");
const styles={linear:LinearSecurityBan};
function Ban({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Ban=Ban;
