const {createElement}=require("react");
const {LinearSecurityFingerprintAlt}=require("../icons/LinearSecurityFingerprintAlt.cjs");
const styles={linear:LinearSecurityFingerprintAlt};
function FingerprintAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.FingerprintAlt=FingerprintAlt;
