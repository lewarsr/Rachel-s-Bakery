// Setting up Veutify Boilerplate code
const { createApp, ref } = Vue;
const { createVuetify } = Vuetify;
const vuetify = createVuetify();

//Theme of app = cooking
const App = {
    setup() {
        
        const subjects = [
            { bakingItem: "Cake",
            AV1: "Whisk",
            AV2: "Pour",
            AV3: "Bake",
            buttonX: "42%",
            buttonY: "49%",
            cardX: "41%",
            cardY: "55%",
            showGameplayCard: ref(false),
            result: ref(null),
            userAction1: ref(null),
            userAction2: ref(null),
            userAction3: ref(null)
            },
            { bakingItem: "Chocolate",
            AV1: "Whisk",
            AV2: "Bake",
            AV3: "Pour",
            buttonX: "10%",
            buttonY: "49%",
            cardX: "11%",
            cardY: "55%",
            showGameplayCard: ref(false),
            result: ref(null),
            userAction1: ref(null),
            userAction2: ref(null),
            userAction3: ref(null)
            },
            { bakingItem: "Pavlova",
            AV1: "Pour",
            AV2: "Whisk",
            AV3: "Bake",
            buttonX: "70%",
            buttonY: "49%",
            cardX: "68%",
            cardY: "55%",
            showGameplayCard: ref(false),
            result: ref(null),
            userAction1: ref(null),
            userAction2: ref(null),
            userAction3: ref(null)
            }
        ]

        const image = "baking.jpg"
        const showReferenceCard = ref(false)
        
        function toggleOpenCloseReferenceCard(){
            if (showReferenceCard.value == false){
                showReferenceCard.value = true;
            } else {
                showReferenceCard.value = false;
            }
        }
        
    

    function toggleOpenCloseGameplayCard(subject){
        if (subject.showGameplayCard.value == false) {
            subject.showGameplayCard.value = true
            subject.userAction1.value = null;
            subject.userAction2.value = null;
            subject.userAction3.value = null;
            subject.result.value = null;
        } 
        else {
            subject.showGameplayCard.value = false;
        }
    }

        function recordUserAction(subject, action) {
            if (subject.userAction1.value === null) {
                subject.userAction1.value = action;
            } else if (subject.userAction2.value === null) {
                subject.userAction2.value = action;
            } else if (subject.userAction3.value === null) {
                subject.userAction3.value = action;
            }
        }

        function validateResult(subject) {
            if (
                subject.userAction1.value === subject.AV1 && 
                subject.userAction2.value === subject.AV2 &&
                subject.userAction3.value === subject.AV3
            ) {
                subject.result.value = "Your treat is made!";
            } else {
                subject.result.value = "Uh oh... something went wrong.";
            }
            savedCount.value++
            
        }
    
        function findCoordinates(event) {
            const windowWidth = window.innerWidth;
            const windowHeight = window.innerHeight;
            const xPercent = (event.clientX / windowWidth) * 100;
            const yPercent = (event.clientY / windowHeight) * 100;
            console.log(`X: ${xPercent.toFixed(2)}%, Y: ${yPercent.toFixed(2)}%`)
        }
    
        const savedCount = ref(0);

        return{
            showReferenceCard, 
            toggleOpenCloseReferenceCard,
            toggleOpenCloseGameplayCard,
            recordUserAction, validateResult, image, findCoordinates,
            subjects, savedCount
        }
    }
}
createApp(App).use(vuetify).mount('#app');