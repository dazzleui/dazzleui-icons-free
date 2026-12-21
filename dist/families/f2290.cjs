const {createElement}=require("react");
const {LinearCommunicationSend}=require("../icons/LinearCommunicationSend.cjs");
const styles={linear:LinearCommunicationSend};
function Send({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Send=Send;
