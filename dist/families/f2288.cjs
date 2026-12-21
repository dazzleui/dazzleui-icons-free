const {createElement}=require("react");
const {LinearCommunicationSendAlt3}=require("../icons/LinearCommunicationSendAlt3.cjs");
const styles={linear:LinearCommunicationSendAlt3};
function SendAlt3({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.SendAlt3=SendAlt3;
