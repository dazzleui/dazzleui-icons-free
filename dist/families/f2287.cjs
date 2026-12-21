const {createElement}=require("react");
const {LinearCommunicationSendAlt2}=require("../icons/LinearCommunicationSendAlt2.cjs");
const styles={linear:LinearCommunicationSendAlt2};
function SendAlt2({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.SendAlt2=SendAlt2;
