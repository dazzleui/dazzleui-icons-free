const {createElement}=require("react");
const {LinearCommunicationMessageSquareXmark}=require("../icons/LinearCommunicationMessageSquareXmark.cjs");
const styles={linear:LinearCommunicationMessageSquareXmark};
function MessageSquareXmark({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.MessageSquareXmark=MessageSquareXmark;
