const {createElement}=require("react");
const {LinearCommunicationSendAlt1}=require("../icons/LinearCommunicationSendAlt1.cjs");
const styles={linear:LinearCommunicationSendAlt1};
function SendAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.SendAlt1=SendAlt1;
