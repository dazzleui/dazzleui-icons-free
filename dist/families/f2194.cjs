const {createElement}=require("react");
const {LinearCommunicationMailOpenInfo}=require("../icons/LinearCommunicationMailOpenInfo.cjs");
const styles={linear:LinearCommunicationMailOpenInfo};
function MailOpenInfo({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.MailOpenInfo=MailOpenInfo;
