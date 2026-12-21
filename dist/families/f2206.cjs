const {createElement}=require("react");
const {LinearCommunicationMail}=require("../icons/LinearCommunicationMail.cjs");
const styles={linear:LinearCommunicationMail};
function Mail({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Mail=Mail;
