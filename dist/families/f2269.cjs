const {createElement}=require("react");
const {LinearCommunicationPhoneLock}=require("../icons/LinearCommunicationPhoneLock.cjs");
const styles={linear:LinearCommunicationPhoneLock};
function PhoneLock({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.PhoneLock=PhoneLock;
