const {createElement}=require("react");
const {LinearSpinnersCertificate}=require("../icons/LinearSpinnersCertificate.cjs");
const styles={linear:LinearSpinnersCertificate};
function Certificate({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Certificate=Certificate;
