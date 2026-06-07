import { colors } from '@/shared/colors'
import BottomSheet, { BottomSheetScrollView } from '@gorhom/bottom-sheet'
import {
  FC,
  PropsWithChildren,
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
} from 'react'
import {
  Modal,
  Platform,
  Pressable,
  ScrollView,
  TouchableWithoutFeedback,
  useWindowDimensions,
  View,
} from 'react-native'

type BottomSheetContextType = {
  openBottomSheet: (content: React.ReactNode, index?: number) => void
  closeBottomSheet: () => void
}

export const BottomSheetContext = createContext({} as BottomSheetContextType)

export const BottomSheetProvider: FC<PropsWithChildren> = ({ children }) => {
  const bottomSheetRef = useRef<BottomSheet>(null)
  const [content, setContent] = useState<React.ReactNode | null>(null)
  const [isOpen, setIsOpen] = useState(false)
  const { height } = useWindowDimensions()

  const snapPoints = useMemo(() => ['70%', '90%'], [])

  const openBottomSheet = useCallback((content: React.ReactNode, index = 0) => {
    setContent(content)
    setIsOpen(true)
    bottomSheetRef.current?.snapToIndex(index)
  }, [])

  const closeBottomSheet = useCallback(() => {
    bottomSheetRef.current?.close()
    setIsOpen(false)
    setContent(null)
  }, [])

  const handleSheetChanges = useCallback((index: number) => {
    if (index === -1) {
      setIsOpen(false)
      setContent(null)
    }
  }, [])

  if (Platform.OS === 'web') {
    return (
      <BottomSheetContext.Provider value={{ openBottomSheet, closeBottomSheet }}>
        {children}

        <Modal
          visible={isOpen}
          transparent
          animationType="slide"
          onRequestClose={closeBottomSheet}
        >
          <TouchableWithoutFeedback onPress={closeBottomSheet}>
            <View className="flex-1 bg-black/60 justify-end">
              <Pressable onPress={(event) => event.stopPropagation()}>
                <View
                  className="bg-background-secondary rounded-t-2xl px-2 pt-4"
                  style={{ maxHeight: height * 0.9 }}
                >
                  <ScrollView
                    keyboardShouldPersistTaps="handled"
                    contentContainerStyle={{ paddingBottom: 32 }}
                  >
                    {content}
                  </ScrollView>
                </View>
              </Pressable>
            </View>
          </TouchableWithoutFeedback>
        </Modal>
      </BottomSheetContext.Provider>
    )
  }

  return (
    <BottomSheetContext.Provider value={{ openBottomSheet, closeBottomSheet }}>
      {children}

      {isOpen && (
        <TouchableWithoutFeedback onPress={closeBottomSheet}>
          <View className="absolute h-full w-full bg-black/60" />
        </TouchableWithoutFeedback>
      )}

      <BottomSheet
        ref={bottomSheetRef}
        index={-1}
        snapPoints={snapPoints}
        enablePanDownToClose
        onChange={handleSheetChanges}
        handleIndicatorStyle={{ backgroundColor: colors.gray[400] }}
        backgroundStyle={{
          backgroundColor: colors['background-secondary'],
          borderTopLeftRadius: 20,
          borderTopRightRadius: 20,
        }}
      >
        <BottomSheetScrollView>{content}</BottomSheetScrollView>
      </BottomSheet>
    </BottomSheetContext.Provider>
  )
}

export const useBottomSheetContext = () => {
  const context = useContext(BottomSheetContext)
  return context
}
