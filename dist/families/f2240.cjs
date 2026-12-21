const {createElement}=require("react");
const {LinearCommunicationMessageSquareDots}=require("../icons/LinearCommunicationMessageSquareDots.cjs");
const styles={linear:LinearCommunicationMessageSquareDots};
function MessageSquareDots({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.MessageSquareDots=MessageSquareDots;
