const {createElement}=require("react");
const {LinearCommunicationMessageSquareArrowUp}=require("../icons/LinearCommunicationMessageSquareArrowUp.cjs");
const styles={linear:LinearCommunicationMessageSquareArrowUp};
function MessageSquareArrowUp({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.MessageSquareArrowUp=MessageSquareArrowUp;
