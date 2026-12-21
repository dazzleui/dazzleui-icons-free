const {createElement}=require("react");
const {LinearCommunicationMessageSquareMedical}=require("../icons/LinearCommunicationMessageSquareMedical.cjs");
const styles={linear:LinearCommunicationMessageSquareMedical};
function MessageSquareMedical({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.MessageSquareMedical=MessageSquareMedical;
