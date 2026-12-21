const {createElement}=require("react");
const {LinearAlertExclamationAlt}=require("../icons/LinearAlertExclamationAlt.cjs");
const styles={linear:LinearAlertExclamationAlt};
function ExclamationAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ExclamationAlt=ExclamationAlt;
