const {createElement}=require("react");
const {LinearSecurityScan}=require("../icons/LinearSecurityScan.cjs");
const styles={linear:LinearSecurityScan};
function Scan({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Scan=Scan;
