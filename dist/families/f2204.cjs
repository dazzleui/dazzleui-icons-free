const {createElement}=require("react");
const {LinearCommunicationMailStar}=require("../icons/LinearCommunicationMailStar.cjs");
const styles={linear:LinearCommunicationMailStar};
function MailStar({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.MailStar=MailStar;
