const {createElement}=require("react");
const {LinearCommunicationMailRefresh}=require("../icons/LinearCommunicationMailRefresh.cjs");
const styles={linear:LinearCommunicationMailRefresh};
function MailRefresh({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.MailRefresh=MailRefresh;
