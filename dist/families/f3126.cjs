const {createElement}=require("react");
const {LinearSecurityDiamondExclamation}=require("../icons/LinearSecurityDiamondExclamation.cjs");
const styles={linear:LinearSecurityDiamondExclamation};
function DiamondExclamation({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.DiamondExclamation=DiamondExclamation;
