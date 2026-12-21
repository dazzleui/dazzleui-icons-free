const {createElement}=require("react");
const {LinearSpinnersCertificateCheck}=require("../icons/LinearSpinnersCertificateCheck.cjs");
const styles={linear:LinearSpinnersCertificateCheck};
function CertificateCheck({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.CertificateCheck=CertificateCheck;
